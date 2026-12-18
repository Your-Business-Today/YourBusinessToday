import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const approaches = vi.hoisted(() => ({ receiveApproachReply: vi.fn() }));
const companies = vi.hoisted(() => ({ receiveCompanyMail: vi.fn() }));
vi.mock('./receiveApproachReply', () => approaches);
vi.mock('$lib/server/companyMail/receiveCompanyMail', () => companies);

const { receiveInboundEmail } = await import('./receiveInboundEmail');

const supabase = {} as SupabaseClient;
const settings = { webhookSecret: 'whsec_x', receivingKey: 're_x' };
const notice = (recipients: string[]) => ({ emailId: 'e-1', recipients });

describe('routing a received email by its recipients', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		approaches.receiveApproachReply.mockResolvedValue({ placed: 'replied: 01234567' });
		companies.receiveCompanyMail.mockResolvedValue(['harbour-lane: kept for its company']);
	});

	it('sends a reply to an approach to the approaches alone', async () => {
		const receipt = await receiveInboundEmail(supabase, notice(['consulting@reply.yourbusiness.today']), settings);
		expect(receipt).toEqual({ approachReply: { placed: 'replied: 01234567' }, companyMail: [] });
		expect(companies.receiveCompanyMail).not.toHaveBeenCalled();
	});

	it('sends mail to a company address to its company alone', async () => {
		const receipt = await receiveInboundEmail(supabase, notice(['harbour-lane@mail.yourbusiness.today']), settings);
		expect(companies.receiveCompanyMail).toHaveBeenCalledWith(supabase, 'e-1', ['harbour-lane'], 're_x');
		expect(approaches.receiveApproachReply).not.toHaveBeenCalled();
		expect(receipt).toEqual({ approachReply: null, companyMail: ['harbour-lane: kept for its company'] });
	});

	it('leaves another product\'s mail unread', async () => {
		const receipt = await receiveInboundEmail(supabase, notice(['hello@in.entwined.pro']), settings);
		expect(receipt).toEqual({ outcome: 'not_ours' });
		expect(approaches.receiveApproachReply).not.toHaveBeenCalled();
		expect(companies.receiveCompanyMail).not.toHaveBeenCalled();
	});
});
