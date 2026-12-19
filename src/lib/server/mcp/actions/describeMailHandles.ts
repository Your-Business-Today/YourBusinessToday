import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
import type { MailHandle } from '$lib/data/mailHandles/mailHandleRules';
import type { CompanySendingToday } from '$lib/data/companyMail/companySending';
import type { CompanyMailReceived } from '$lib/data/companyMail/companyMailReceived';

export function noHandleYet(organisationName: string): string {
	return `${organisationName} has not chosen a handle yet. A manager chooses it with choose_mail_handle or on its Mailboxes page.`;
}

export function describeMailHandle(organisationName: string, handle: MailHandle): string {
	return `${organisationName}'s handle is ${handle.handle}, chosen ${formatBritishDate(handle.chosenAt)}: its address is ${handle.address}.`;
}

/** What leaves from the address, and how much of today's limit it has used. */
export function describeSendingToday(organisationName: string, today: CompanySendingToday | null): string {
	const sent = today === null ? '' : ` ${today.sentToday} of ${today.limit} emails have left from it today.`;
	return `Invoices, chasers, quotes and signing requests go out from it in ${organisationName}'s name, with replies to its Inbox.${sent}`;
}

function describeOne(received: CompanyMailReceived): string {
	const when = formatUkDateTime(received.receivedAt);
	if (received.organisationName !== null) return `- ${when}, to ${received.address}: kept for ${received.organisationName}`;
	return `- ${when}, to ${received.address}: held, no company holds the handle. From ${received.fromEmail}, "${received.subject}"`;
}

export function describeCompanyMailReceived(received: CompanyMailReceived[]): string {
	if (received.length === 0) return 'No mail has been received at a company address yet.';
	return ['The latest mail received at company addresses, newest first:', ...received.map(describeOne)].join('\n');
}
