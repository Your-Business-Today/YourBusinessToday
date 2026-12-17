import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

const record = vi.hoisted(() => ({
	keepReceivedReply: vi.fn(),
	markReplyForwarded: vi.fn(),
	markReplyPlaced: vi.fn()
}));
const placing = vi.hoisted(() => ({ placingOf: vi.fn() }));
const forwarding = vi.hoisted(() => ({ forwardToConsulting: vi.fn() }));
vi.mock('./receivedReplyRecord', () => record);
vi.mock('./placeReceivedReply', () => placing);
vi.mock('./forwardToConsulting', () => forwarding);
vi.mock('./resendReceiving', () => ({
	readReceivedReply: vi.fn(async () => reply),
	readReceivedAttachments: vi.fn(async () => [])
}));

const { receiveApproachReply } = await import('./receiveApproachReply');

const reply: ReceivedReply = {
	resendEmailId: 'e-1',
	fromEmail: 'sam@firm.co.uk',
	toEmails: [],
	subject: 'Re: Your quotes',
	textBody: 'Yes',
	htmlBody: '',
	headers: {}
};
const supabase = {} as SupabaseClient;
const settings = { webhookSecret: 'whsec_x', receivingKey: 're_x' };
const matched = { approachId: 'approach-1', companyNumber: '01234567' };

describe('receiving a reply to an approach', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		forwarding.forwardToConsulting.mockResolvedValue('sent');
		placing.placingOf.mockResolvedValue(matched);
	});

	it('puts a new reply on its firm and sends consulting its copy', async () => {
		record.keepReceivedReply.mockResolvedValue({
			id: 'r-1',
			isForwarded: false,
			isPlaced: false
		});
		expect(await receiveApproachReply(supabase, 'e-1', settings)).toEqual({
			placed: 'replied: 01234567'
		});
		expect(record.markReplyPlaced).toHaveBeenCalledWith(supabase, 'r-1', matched);
		expect(record.markReplyForwarded).toHaveBeenCalledWith(supabase, 'r-1');
	});

	it('holds a reply that matches no approach, and still sends consulting its copy', async () => {
		record.keepReceivedReply.mockResolvedValue({
			id: 'r-1',
			isForwarded: false,
			isPlaced: false
		});
		placing.placingOf.mockResolvedValue({ heldBecause: 'no_approach' });
		expect(await receiveApproachReply(supabase, 'e-1', settings)).toEqual({
			placed: 'held: no_approach'
		});
		expect(forwarding.forwardToConsulting).toHaveBeenCalledOnce();
	});

	it('does nothing twice when Resend sends the same reply again', async () => {
		record.keepReceivedReply.mockResolvedValue({
			id: 'r-1',
			isForwarded: true,
			isPlaced: true
		});
		await receiveApproachReply(supabase, 'e-1', settings);
		expect(placing.placingOf).not.toHaveBeenCalled();
		expect(forwarding.forwardToConsulting).not.toHaveBeenCalled();
	});

	it('places the reply but throws when the copy fails, so Resend tries the copy again', async () => {
		record.keepReceivedReply.mockResolvedValue({
			id: 'r-1',
			isForwarded: false,
			isPlaced: false
		});
		forwarding.forwardToConsulting.mockResolvedValue('failed');
		await expect(receiveApproachReply(supabase, 'e-1', settings)).rejects.toThrow('was failed');
		expect(record.markReplyPlaced).toHaveBeenCalledOnce();
		expect(record.markReplyForwarded).not.toHaveBeenCalled();
	});
});
