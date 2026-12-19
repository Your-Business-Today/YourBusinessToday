import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

const record = vi.hoisted(() => ({ keepCompanyEmail: vi.fn() }));
const handles = vi.hoisted(() => ({ findHandleOrganisationId: vi.fn() }));
vi.mock('./receivedCompanyEmailRecord', () => record);
vi.mock('$lib/server/mailHandles/mailHandleRecord', () => handles);
vi.mock('$lib/server/receivedReplies/resendReceiving', () => ({ readReceivedReply: vi.fn(async () => email) }));

const { receiveCompanyMail } = await import('./receiveCompanyMail');

const email: ReceivedReply = {
	resendEmailId: 'e-1',
	fromEmail: 'sam@supplier.example',
	toEmails: ['harbour-lane@mail.yourbusiness.today', 'nobody-yet@mail.yourbusiness.today'],
	subject: 'Invoice 12',
	textBody: 'Attached.',
	htmlBody: '',
	headers: {}
};
const supabase = {} as SupabaseClient;
const organisationsByHandle: Record<string, string | null> = { 'harbour-lane': 'org-1', 'nobody-yet': null };

describe('receiving mail at a company address', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		handles.findHandleOrganisationId.mockImplementation(async (_supabase, handle: string) => organisationsByHandle[handle] ?? null);
	});

	it('keeps it for the company holding the handle, and holds it for staff where nobody does', async () => {
		const receipts = await receiveCompanyMail(supabase, 'e-1', ['harbour-lane', 'nobody-yet'], 're_x');
		expect(record.keepCompanyEmail).toHaveBeenCalledWith(supabase, email, 'harbour-lane', 'org-1');
		expect(record.keepCompanyEmail).toHaveBeenCalledWith(supabase, email, 'nobody-yet', null);
		expect(receipts).toEqual(['harbour-lane: kept for its company', 'nobody-yet: held, no company holds the handle']);
	});
});
