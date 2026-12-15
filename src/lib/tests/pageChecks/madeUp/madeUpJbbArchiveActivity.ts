import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const pm = 'pm@made-up.example';

/** Made-up calendar events, useful information and activity on Alder Row; never a row of a real export. */
export const madeUpActivityTables: MadeUpExport = {
	DirectoryUsers: [{ Email: pm, DisplayName: 'Pat Madeup' }],
	CalendarEvents: [
		{ CalendarEventId: 'mu-cal-1', ProjectId: alderRowId, Number: '1', Title: 'Made-up brick delivery', Kind: '1', Date: '2026-10-05T00:00:00.0000000+00:00', StartTime: '08:30', EndDate: '', ClientVisible: 'true', BookedByEmail: pm, CreatedByEmail: pm, Notes: '' },
		{ CalendarEventId: 'mu-cal-2', ProjectId: '', Number: '2', Title: 'Made-up interview', Kind: '2', Date: '2026-10-06T00:00:00.0000000+00:00', StartTime: '', EndDate: '2026-10-07T00:00:00.0000000+00:00', ClientVisible: 'false', BookedByEmail: '', CreatedByEmail: pm, Notes: '' }
	],
	UsefulInformationNotes: [
		{ UsefulInformationNoteId: 'mu-note-1', ProjectId: alderRowId, Title: 'Made-up key safe', Body: 'Made-up code by the side gate', CreatedAt: '2026-06-01T09:00:00.0000000+00:00', CreatedByEmail: pm, UpdatedAt: '', UpdatedByEmail: '', SecretCiphertext: '' }
	],
	AuditEvents: [
		{ AuditEventId: 'mu-audit-1', ProjectId: alderRowId, EventType: '83', Detail: 'Live Delivery → On hold', RecordReference: '', OccurredAt: '2026-11-04T14:02:00.0000000+00:00', ActorEmail: pm },
		{ AuditEventId: 'mu-audit-2', ProjectId: alderRowId, EventType: '57', Detail: 'Made-up hidden', RecordReference: '', OccurredAt: '2026-11-03T10:00:00.0000000+00:00', ActorEmail: pm }
	],
	Requests: [{ RequestId: 'mu-req-1', ProjectId: alderRowId, Reference: 'RFI-001', RaisedAt: '2026-03-02T09:00:00.0000000+00:00', RaisedByEmail: pm }],
	VariationOrders: [{ VariationOrderId: 'mu-vo-1', ProjectId: alderRowId, Number: '7', Title: 'Made-up extra window', CreatedAt: '2026-04-01T09:00:00.0000000+00:00', CreatedByEmail: pm }],
	SiteInstructions: [{ SiteInstructionId: 'mu-si-1', ProjectId: alderRowId, Number: '3', CreatedAt: '2026-05-01T09:00:00.0000000+00:00', RaisedByEmail: pm }],
	ValuationInvoices: [{ ValuationInvoiceId: 'mu-vi-1', ProjectId: alderRowId, Reference: 'VI-0001', RaisedAt: '2026-09-01T09:00:00.0000000+00:00', SubmittedAt: '', ApprovedAt: '', IssuedAt: '', PaidAt: '2026-10-01T09:00:00.0000000+00:00' }]
};

/** A made-up export of Alder Row with two calendar events, one a company event, a note of useful information and a little activity. */
export function jbbArchiveActivityHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpActivityTables }, []);
}
