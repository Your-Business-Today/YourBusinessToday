import type { SupabaseClient } from '@supabase/supabase-js';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { renderInviteEmail } from '$lib/server/email/inviteEmailShell';
import { escapeHtml } from '$lib/data/escapeHtml';
import { companyDetails } from '$lib/data/companyDetails';
import { payPeriodInWords } from '$lib/components/staff/payWords';
import type { PayPeriod } from '$lib/data/staff/pay/payPeriod';
import type { StaffMember } from '$lib/data/staff/staffDetails';

const subject = 'Your payslip is ready';
const openLabel = 'Open your payslip';

function payslipUrlOf(member: StaffMember, period: PayPeriod): string {
	return `${companyDetails.websiteUrl}/organisations/${member.organisationId}/staff/${member.id}/payslips/${period.id}`;
}

/** Tells one person, at their login's address, that their payslip for the period is ready; the figures stay on the site. */
export async function emailPayslipReady(supabase: SupabaseClient, member: StaffMember, period: PayPeriod): Promise<void> {
	if (member.accountId === null) return;
	const [account] = await getAccountsById(supabase, [member.accountId]);
	if (account === undefined) return;
	const sentence = `Your payslip for ${payPeriodInWords(period)} is ready to read in Your Business Today.`;
	const html = renderInviteEmail(escapeHtml(subject), escapeHtml(sentence), payslipUrlOf(member, period), openLabel);
	await sendTransactionalEmail({ to: account.email, subject, html });
}
