import type { SupabaseClient } from '@supabase/supabase-js';
import { dailyLimitRefusal, hasReachedTheDailyLimit, type CompanySendingKind, type CompanySendingToday } from '$lib/data/companyMail/companySending';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { addressInTheNameOf } from '$lib/server/email/addressName';
import { sendTransactionalEmail, type TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { keepCompanyMailSending } from './companyMailSendingRecord';
import { findCompanySendingToday } from './companySendingToday';

/** An email a company sends: whose it is, the name its customer knows it by, what it is, and the email as it goes without an address of its own. */
export type CompanyEmail = { organisationId: string; senderName: string; kind: CompanySendingKind; email: TransactionalEmail };

/** The company's address has sent all it may today, so the email was not sent. */
export class CompanySendingRefusal extends Error {}

function refusalOf(today: CompanySendingToday): CompanySendingRefusal {
	return new CompanySendingRefusal(dailyLimitRefusal(today));
}

/** Why the company cannot send now, said before anything is kept, or null when it can. */
export async function companySendingRefusal(supabase: SupabaseClient, organisationId: string): Promise<string | null> {
	const today = await findCompanySendingToday(supabase, organisationId);
	if (today === null || !hasReachedTheDailyLimit(today)) return null;
	return dailyLimitRefusal(today);
}

/**
 * Sends the email from the company's own address, <handle>@mail.yourbusiness.today, in its name, with replies to the
 * same address so they arrive in its Inbox, and keeps the sending against its daily limit. A company with no handle
 * sends as it always did; one that has reached the limit sends nothing and is told why.
 */
export async function sendFromCompanyAddress(supabase: SupabaseClient, companyEmail: CompanyEmail): Promise<EmailDelivery> {
	const { organisationId, senderName, kind, email } = companyEmail;
	const today = await findCompanySendingToday(supabase, organisationId);
	if (today === null) return sendTransactionalEmail(email);
	if (hasReachedTheDailyLimit(today)) throw refusalOf(today);
	const { address } = today;
	const delivery = await sendTransactionalEmail({ ...email, from: addressInTheNameOf(senderName, address), replyTo: address });
	if (delivery !== emailDeliveries.sent) return delivery;
	await keepCompanyMailSending(supabase, { organisationId, kind, fromAddress: address, sentTo: email.to, subject: email.subject });
	return delivery;
}
