import type { SupabaseClient } from '@supabase/supabase-js';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { getDirectorsOfOrganisation } from '$lib/server/boardroom/getDirectorsOfOrganisation';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { renderInviteEmail } from '$lib/server/email/inviteEmailShell';
import { escapeHtml } from '$lib/data/escapeHtml';
import { companyDetails } from '$lib/data/companyDetails';
import { sittingDirectors } from '$lib/data/boardroomDirector';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** One email about a person's holiday: its subject and the sentence it says. */
export type LeaveEmail = { subject: string; sentence: string };

const openLabel = 'Open their holiday';

function recordUrlOf(member: StaffMember): string {
	return `${companyDetails.websiteUrl}/organisations/${member.organisationId}/staff/${member.id}`;
}

async function emailAccounts(supabase: SupabaseClient, accountIds: string[], member: StaffMember, email: LeaveEmail): Promise<void> {
	if (accountIds.length === 0) return;
	const accounts = await getAccountsById(supabase, accountIds);
	const html = renderInviteEmail(escapeHtml(email.subject), escapeHtml(email.sentence), recordUrlOf(member), openLabel);
	await Promise.all(accounts.map((account) => sendTransactionalEmail({ to: account.email, subject: email.subject, html })));
}

/** The logins that decide a person's holiday: their line manager's, or else every sitting director's. */
async function approverAccountIds(supabase: SupabaseClient, member: StaffMember, register: StaffMember[]): Promise<string[]> {
	const manager = register.find((candidate) => candidate.id === member.lineManagerId);
	if (manager !== undefined && manager.accountId !== null) return [manager.accountId];
	const directors = sittingDirectors(await getDirectorsOfOrganisation(supabase, member.organisationId));
	return directors.flatMap((director) => (director.accountId === null ? [] : [director.accountId]));
}

/** Tells whoever decides a person's holiday. */
export async function emailLeaveApprovers(supabase: SupabaseClient, member: StaffMember, register: StaffMember[], email: LeaveEmail): Promise<void> {
	await emailAccounts(supabase, await approverAccountIds(supabase, member, register), member, email);
}

/** Tells the person themselves, where they have a login. */
export async function emailLeavePerson(supabase: SupabaseClient, member: StaffMember, email: LeaveEmail): Promise<void> {
	if (member.accountId === null) return;
	await emailAccounts(supabase, [member.accountId], member, email);
}
