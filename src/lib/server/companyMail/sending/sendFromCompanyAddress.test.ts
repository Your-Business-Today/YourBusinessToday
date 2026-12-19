import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const handles = vi.hoisted(() => ({ readMailHandle: vi.fn() }));
const sendings = vi.hoisted(() => ({ countSentSince: vi.fn(), keepCompanyMailSending: vi.fn() }));
const resend = vi.hoisted(() => ({ sendTransactionalEmail: vi.fn() }));
vi.mock('$lib/server/mailHandles/mailHandleRecord', () => handles);
vi.mock('./companyMailSendingRecord', () => sendings);
vi.mock('$lib/server/email/sendTransactionalEmail', () => resend);

const { CompanySendingRefusal, companySendingRefusal, sendFromCompanyAddress } = await import('./sendFromCompanyAddress');

const supabase = {} as SupabaseClient;
const address = 'harbour-lane@mail.yourbusiness.today';
const handle = { organisationId: 'org-1', handle: 'harbour-lane', address, chosenAt: '2026-12-18T09:00:00Z' };
const accountsSender = '"Harbour Lane Ltd via Your Business Today" <accounts@yourbusiness.today>';
const email = { from: accountsSender, to: 'hannah@elmrow.example', subject: 'Invoice 12', replyTo: 'office@harbourlane.example', bcc: 'office@harbourlane.example' };
const invoice = { organisationId: 'org-1', senderName: 'Harbour Lane Ltd', kind: 'invoice' as const, email };

describe('mail a company sends leaves from its own address', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		handles.readMailHandle.mockResolvedValue(handle);
		sendings.countSentSince.mockResolvedValue(3);
		resend.sendTransactionalEmail.mockResolvedValue('sent');
	});

	it('goes from the address in the company name, with replies to it, and is kept against the day', async () => {
		expect(await sendFromCompanyAddress(supabase, invoice)).toBe('sent');
		const sent = { ...email, from: `"Harbour Lane Ltd" <${address}>`, replyTo: address };
		expect(resend.sendTransactionalEmail).toHaveBeenCalledWith(sent);
		const kept = { organisationId: 'org-1', kind: 'invoice', fromAddress: address, sentTo: email.to, subject: email.subject };
		expect(sendings.keepCompanyMailSending).toHaveBeenCalledWith(supabase, kept);
	});

	it('goes as it always did while the company has no handle', async () => {
		handles.readMailHandle.mockResolvedValue(null);
		expect(await sendFromCompanyAddress(supabase, invoice)).toBe('sent');
		expect(resend.sendTransactionalEmail).toHaveBeenCalledWith(email);
		expect(sendings.keepCompanyMailSending).not.toHaveBeenCalled();
	});

	it('goes as it always did until its sendings can be counted', async () => {
		sendings.countSentSince.mockResolvedValue(null);
		await sendFromCompanyAddress(supabase, invoice);
		expect(resend.sendTransactionalEmail).toHaveBeenCalledWith(email);
	});

	it('keeps nothing when the email did not go', async () => {
		resend.sendTransactionalEmail.mockResolvedValue('failed');
		expect(await sendFromCompanyAddress(supabase, invoice)).toBe('failed');
		expect(sendings.keepCompanyMailSending).not.toHaveBeenCalled();
	});

	it('sends nothing once the address has sent all it may today, and says why', async () => {
		sendings.countSentSince.mockResolvedValue(200);
		await expect(sendFromCompanyAddress(supabase, invoice)).rejects.toBeInstanceOf(CompanySendingRefusal);
		expect(resend.sendTransactionalEmail).not.toHaveBeenCalled();
		expect(await companySendingRefusal(supabase, 'org-1')).toMatch(/at most 200 a day/);
	});

	it('refuses nothing below the limit or without a handle', async () => {
		sendings.countSentSince.mockResolvedValue(199);
		expect(await companySendingRefusal(supabase, 'org-1')).toBeNull();
		handles.readMailHandle.mockResolvedValue(null);
		expect(await companySendingRefusal(supabase, 'org-1')).toBeNull();
	});
});
