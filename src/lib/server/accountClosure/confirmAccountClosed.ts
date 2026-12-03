import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { consultingMailbox } from '$lib/data/emailToSendRules';
import { ukClockAt } from '$lib/data/ukClock';
import { writeAccountClosureEmail } from '$lib/data/accountClosure/accountClosureEmail';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { renderServiceEndEmail } from '$lib/server/serviceEnding/serviceEndEmailHtml';
import type { OrganisationMember } from '$lib/server/organisations/organisationMemberRecord';
import { accountClosureTable, paragraphBreak } from './accountClosureRecord';
import { refusalOfClosureValues } from './accountClosureRules';

/** One person taken off an organisation: who, from which organisation, who did it, and everyone who was on it. */
export type ClosedAccount = {
	organisation: { id: string; name: string };
	closed: OrganisationMember;
	membersBefore: OrganisationMember[];
	closedBy: string;
};

/**
 * Tells every other manager of the organisation, by email with a copy to consulting@, the day the person's access
 * ended, and keeps each email in the organisation's sent log with how its sending went. Answers what happened.
 */
export async function confirmAccountClosed(service: SupabaseClient, closure: ClosedAccount): Promise<string> {
	const managers = closure.membersBefore.filter((member) => isManagerToTell(member, closure.closed));
	if (managers.length === 0) return 'No other manager of the organisation has an email address, so no confirmation was sent.';
	const closedOn = ukClockAt(new Date()).date;
	const outcomes = await Promise.all(managers.map((manager) => confirmTo(service, closure, manager, closedOn)));
	return outcomes.join(' ');
}

function isManagerToTell(member: OrganisationMember, closed: OrganisationMember): boolean {
	return member.isManager && member.id !== closed.id && member.email !== '';
}

async function confirmTo(service: SupabaseClient, closure: ClosedAccount, manager: OrganisationMember, closedOn: string): Promise<string> {
	const { organisation, closed: closedMember } = closure;
	const closed = { name: closedMember.name, email: closedMember.email };
	const email = writeAccountClosureEmail({ managerName: manager.name, closed, organisationName: organisation.name, closedOn });
	const refusal = refusalOfClosureValues(closed, manager, email);
	if (refusal !== null) return `No confirmation went to ${manager.name}: ${refusal}`;
	const html = renderServiceEndEmail(email);
	const delivery = await sendTransactionalEmail({ to: manager.email, subject: email.subject, html, bcc: consultingMailbox, replyTo: consultingMailbox });
	const row = {
		organisation_id: organisation.id,
		closed_account_id: closedMember.id,
		closed_name: closed.name,
		closed_email: closed.email,
		closed_on: closedOn,
		closed_by: closure.closedBy,
		recipient_account_id: manager.id,
		recipient_name: manager.name,
		recipient_email: manager.email,
		subject: email.subject,
		body: email.paragraphs.join(paragraphBreak),
		delivery
	};
	const { error } = await service.from(accountClosureTable).insert(row);
	if (error !== null) throw error;
	return outcomeSentence(manager, delivery);
}

const undelivered: Record<Exclude<EmailDelivery, 'sent'>, string> = {
	skipped: 'email is not set up on this site',
	failed: 'the email could not be sent'
};

function outcomeSentence(manager: OrganisationMember, delivery: EmailDelivery): string {
	if (delivery === emailDeliveries.sent) return `A confirmation went to ${manager.name}.`;
	return `No confirmation reached ${manager.name}: ${undelivered[delivery]}; it is kept in the sent log.`;
}
