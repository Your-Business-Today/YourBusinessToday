import { describe, expect, it } from 'vitest';
import { archivedAuditEventOf } from './auditEvents';
import { auditTrailFiltersOf, auditTrailPageOf } from './auditTrail';
import { categoryOfSlug, communicationFamilies, isFiledToFamily } from './communicationFamilies';
import { filedEmailsOf } from './filedEmails';
import { pathwayTabsOf, projectCommunicationPathways } from './pathways';

const event = (fields: Record<string, string>) =>
	archivedAuditEventOf({ AuditEventId: fields.AuditEventId ?? 'e', OccurredAt: '2026-11-02T09:00:00Z', EventType: '1', ...fields });

describe('the archived communications and audit trail', () => {
	it('names an event as the portal did, and a kind it never named by its own name', () => {
		expect(event({ EventType: '12' }).eventLabel).toBe('Cost centre recoded');
		expect(event({ EventType: '13' }).eventLabel).toBe('EmailSent');
		expect(event({ EventType: '999' }).eventLabel).toBe('999');
	});

	it('links only a request to its page, as the audit trail did', () => {
		const request = event({ RecordType: '0', ProjectId: 'p', RecordId: 'r', RecordReference: 'RFI-001' });
		expect(request.recordHref).toBe('/archive/jbb/projects/p/requests/view/r');
		expect(event({ RecordType: '9', ProjectId: 'p', RecordId: 'd' }).recordHref).toBeNull();
	});

	it('gathers the events of one email into one row with every record it fed, and leaves out events about no email', () => {
		const emails = filedEmailsOf([
			event({ AuditEventId: 'a', EmailMessageId: 'm1', RecordReference: 'RFI-001', Pathway: 'Client' }),
			event({ AuditEventId: 'b', EmailMessageId: 'm1', RecordReference: 'CC-01', OccurredAt: '2026-11-03T09:00:00Z' }),
			event({ AuditEventId: 'c', EventType: '12', RecordReference: 'VR-001' })
		]);
		expect(emails).toHaveLength(1);
		expect(emails[0].records.map(({ reference }) => reference)).toEqual(['CC-01', 'RFI-001']);
		expect(emails[0].pathway).toBe('Client');
	});

	it("keeps a family's emails by its records, its general one included, and reads its category from the address", () => {
		const suppliers = communicationFamilies.suppliers;
		expect(isFiledToFamily(suppliers, 'supplier-comms')).toBe(true);
		expect(isFiledToFamily(suppliers, 'subcontractor-comms-materials')).toBe(true);
		expect(isFiledToFamily(suppliers, 'subcontractor-comms-chase')).toBe(false);
		expect(categoryOfSlug(communicationFamilies.subcontractors, 'h-s')?.chipLabel).toBe('H&S');
		expect(categoryOfSlug(communicationFamilies.subcontractors, 'nothing')).toBeNull();
	});

	it('narrows the audit trail by pathway, event and project, and shows one page more when asked', () => {
		const events = Array.from({ length: 60 }, (_, place) => event({ AuditEventId: `e${place}`, Pathway: 'Client', ProjectId: place % 2 === 0 ? 'p' : 'q' }));
		const firstPage = new URL('https://example.test/archive/jbb/audit?pathway=Client');
		const page = auditTrailPageOf(events, auditTrailFiltersOf(firstPage), firstPage);
		expect(page.events).toHaveLength(50);
		expect(page.moreHref).toBe('/archive/jbb/audit?pathway=Client&pages=2');
		const narrowed = new URL('https://example.test/archive/jbb/audit?project=p&event=1');
		expect(auditTrailPageOf(events, auditTrailFiltersOf(narrowed), narrowed).total).toBe(30);
	});

	it('keeps the other filters on a pathway chip and starts it from the first page', () => {
		const url = new URL('https://example.test/archive/jbb/audit?event=1&pages=3');
		const { tabs, selectedKey } = pathwayTabsOf(url, projectCommunicationPathways);
		expect(selectedKey).toBe('all');
		expect(tabs.find(({ key }) => key === 'Client')?.href).toBe('/archive/jbb/audit?event=1&pathway=Client');
	});
});
