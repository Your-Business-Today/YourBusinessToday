import type { KeptRow } from '../financials/financialsExport';
import { feedMomentOf, instantOf } from '../activity/ukMoments';
import { archiveHref } from '../jbbArchiveSite';
import { auditEventLabelOf } from './auditEventLabels';

/** The record types the portal kept on an audit event, by the number the export kept. */
export const AuditRecordTypes = {
	request: '0'
} as const;

/** One event on the portal's audit trail, as the export kept it. */
export type ArchivedAuditEvent = {
	eventId: string;
	occurredAt: string;
	moment: string;
	actor: string;
	eventType: string;
	eventLabel: string;
	pathway: string;
	projectId: string;
	recordType: string;
	recordId: string;
	recordReference: string;
	recordHref: string | null;
	detail: string;
	messageKey: string;
};

/** An audit event from its archived row. */
export function archivedAuditEventOf(fields: KeptRow): ArchivedAuditEvent {
	const { AuditEventId = '', OccurredAt = '', ActorEmail = '', EventType = '', Pathway = '', ProjectId = '' } = fields;
	const { RecordType = '', RecordId = '', RecordReference = '', Detail = '', EmailMessageId = '', InternetMessageId = '' } = fields;
	return {
		eventId: AuditEventId,
		occurredAt: OccurredAt,
		moment: feedMomentOf(OccurredAt),
		actor: ActorEmail,
		eventType: EventType.trim(),
		eventLabel: auditEventLabelOf(EventType),
		pathway: Pathway,
		projectId: ProjectId,
		recordType: RecordType.trim(),
		recordId: RecordId,
		recordReference: RecordReference,
		recordHref: requestHrefOf(RecordType.trim(), ProjectId, RecordId),
		detail: Detail,
		messageKey: EmailMessageId || InternetMessageId || AuditEventId
	};
}

/** Requests were the only records the audit trail linked to; every other reference reads as plain text. */
function requestHrefOf(recordType: string, projectId: string, recordId: string): string | null {
	const isLinkedRequest = recordType === AuditRecordTypes.request && projectId !== '' && recordId !== '';
	if (!isLinkedRequest) return null;
	return archiveHref(`/projects/${projectId}/requests/view/${recordId}`);
}

/** The events newest first, as the audit trail listed them. */
export function newestFirst<Event extends { occurredAt: string }>(events: Event[]): Event[] {
	return [...events].sort((first, second) => (instantOf(second.occurredAt) ?? 0) - (instantOf(first.occurredAt) ?? 0));
}
