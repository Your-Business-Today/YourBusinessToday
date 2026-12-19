import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

const record = vi.hoisted(() => ({ keepCompanyEmail: vi.fn() }));
const storage = vi.hoisted(() => ({ keepCompanyMailAttachments: vi.fn() }));
const handles = vi.hoisted(() => ({ findHandleOrganisationId: vi.fn() }));
const resend = vi.hoisted(() => ({ readReceivedReply: vi.fn(), readReceivedFiles: vi.fn() }));
vi.mock('./receivedCompanyEmailRecord', () => record);
vi.mock('./companyMailAttachmentStorage', () => storage);
vi.mock('$lib/server/mailHandles/mailHandleRecord', () => handles);
vi.mock('$lib/server/receivedReplies/resendReceiving', () => resend);

const { receiveCompanyMail } = await import('./receiveCompanyMail');

const email: ReceivedReply = {
	resendEmailId: 'e-1',
	fromEmail: 'sam@supplier.example',
	toEmails: ['harbour-lane@mail.yourbusiness.today', 'quay-street@mail.yourbusiness.today', 'nobody-yet@mail.yourbusiness.today'],
	subject: 'Invoice 12',
	textBody: 'Attached.',
	htmlBody: '',
	headers: {}
};
const invoice = { filename: 'invoice-12.pdf', contentType: 'application/pdf', bytes: Buffer.from('%PDF') };
const supabase = {} as SupabaseClient;
const organisationsByHandle: Record<string, string | null> = { 'harbour-lane': 'org-1', 'quay-street': 'org-2', 'nobody-yet': null };

describe('receiving mail at a company address', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		handles.findHandleOrganisationId.mockImplementation(async (_supabase, handle: string) => organisationsByHandle[handle] ?? null);
		record.keepCompanyEmail.mockImplementation(async (_supabase, _email, handle: string) => `kept-${handle}`);
		resend.readReceivedReply.mockResolvedValue(email);
		resend.readReceivedFiles.mockResolvedValue([invoice]);
	});

	it('keeps it for the company holding the handle, and holds it for staff where nobody does', async () => {
		const receipts = await receiveCompanyMail(supabase, 'e-1', ['harbour-lane', 'nobody-yet'], 're_x');
		expect(record.keepCompanyEmail).toHaveBeenCalledWith(supabase, email, 'harbour-lane', 'org-1');
		expect(record.keepCompanyEmail).toHaveBeenCalledWith(supabase, email, 'nobody-yet', null);
		expect(receipts).toEqual(['harbour-lane: kept for its company', 'nobody-yet: held, no company holds the handle']);
	});

	it('keeps the files for each company it reached, fetching them from Resend once, and none for held mail', async () => {
		await receiveCompanyMail(supabase, 'e-1', ['harbour-lane', 'quay-street', 'nobody-yet'], 're_x');
		expect(resend.readReceivedFiles).toHaveBeenCalledTimes(1);
		expect(storage.keepCompanyMailAttachments).toHaveBeenCalledTimes(2);
		expect(storage.keepCompanyMailAttachments).toHaveBeenCalledWith(supabase, { emailId: 'kept-harbour-lane', organisationId: 'org-1' }, [invoice]);
		expect(storage.keepCompanyMailAttachments).toHaveBeenCalledWith(supabase, { emailId: 'kept-quay-street', organisationId: 'org-2' }, [invoice]);
	});

	it('fetches no files when the mail reached no company', async () => {
		await receiveCompanyMail(supabase, 'e-1', ['nobody-yet'], 're_x');
		expect(resend.readReceivedFiles).not.toHaveBeenCalled();
	});
});
