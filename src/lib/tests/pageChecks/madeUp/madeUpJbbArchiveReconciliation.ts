import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import { keptMoment } from './madeUpJbbArchiveValuationClaims';
import type { MadeUpData } from '../standIn/madeUpData';

const costCentreRecoded = '12';
const valuationLocked = '33';

const madeUpAuditEvent = (id: string, eventType: string, day: string, reference: string, detail: string) => ({
	AuditEventId: id,
	OccurredAt: keptMoment(day),
	ActorEmail: 'made-up.surveyor@example.test',
	EventType: eventType,
	Pathway: '',
	ProjectId: alderRowId,
	RecordReference: reference,
	Detail: detail
});

const madeUpAuditTables: MadeUpExport = {
	AuditEvents: [
		madeUpAuditEvent('mu-audit-1', costCentreRecoded, '2026-11-02', 'MU-LINE-0001', 'Made-up excavation moved from Groundworks to Drainage'),
		madeUpAuditEvent('mu-audit-2', costCentreRecoded, '2026-11-09', 'MU-LINE-0002', 'Made-up rooflight moved from Roofing to Glazing'),
		madeUpAuditEvent('mu-audit-3', valuationLocked, '2026-11-10', 'MU-CLAIM-1', 'Made-up claim locked')
	]
};

/** A made-up export of Alder Row with two cost centre moves on its audit trail, and one other event the page leaves out. */
export function jbbArchiveReconciliationHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpAuditTables }, []);
}
