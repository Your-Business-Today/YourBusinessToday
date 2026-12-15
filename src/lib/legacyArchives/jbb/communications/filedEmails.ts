import { newestFirst, type ArchivedAuditEvent } from './auditEvents';

/** The audit events that say an email was filed to a record, raised one, or was drafted or sent from the portal. */
const emailEventTypes = new Set(['0', '1', '2', '7', '13']);

/** A record an email was filed to, with the archive's page for it where the portal had one. */
export type FiledEmailRecord = { reference: string; href: string | null };

/**
 * One email on the record: the mailbox itself was never exported, so what the archive holds is the portal's
 * trail of the email being filed, raised from, drafted or sent, gathered by the message it was about.
 */
export type FiledEmail = {
	messageKey: string;
	occurredAt: string;
	moment: string;
	actor: string;
	eventLabel: string;
	pathway: string;
	records: FiledEmailRecord[];
	detail: string;
};

/** Every email the events speak of, newest first, each with every record it was filed to. */
export function filedEmailsOf(events: ArchivedAuditEvent[]): FiledEmail[] {
	const emailEvents = newestFirst(events.filter(({ eventType }) => emailEventTypes.has(eventType)));
	const byMessage = new Map<string, ArchivedAuditEvent[]>();
	for (const event of emailEvents) byMessage.set(event.messageKey, [...(byMessage.get(event.messageKey) ?? []), event]);
	return [...byMessage.values()].map(filedEmailOf);
}

function filedEmailOf(events: ArchivedAuditEvent[]): FiledEmail {
	const [newest] = events;
	return {
		messageKey: newest.messageKey,
		occurredAt: newest.occurredAt,
		moment: newest.moment,
		actor: newest.actor,
		eventLabel: newest.eventLabel,
		pathway: events.map(({ pathway }) => pathway).find((pathway) => pathway !== '') ?? '',
		records: recordsOf(events),
		detail: newest.detail
	};
}

function recordsOf(events: ArchivedAuditEvent[]): FiledEmailRecord[] {
	const named = events.filter(({ recordReference }) => recordReference !== '');
	const byReference = new Map(named.map(({ recordReference, recordHref }) => [recordReference, recordHref]));
	return [...byReference].map(([reference, href]) => ({ reference, href })).sort((first, second) => first.reference.localeCompare(second.reference));
}
