import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const keptMoment = (day: string) => `${day}T09:00:00.0000000+00:00`;

const madeUpEvent = (eventId: string, eventType: string, day: string, more: Record<string, string>) => ({
	AuditEventId: eventId,
	OccurredAt: keptMoment(day),
	ActorEmail: 'office@made-up.example',
	EventType: eventType,
	Pathway: '',
	ProjectId: '',
	RecordType: '',
	RecordId: '',
	RecordReference: '',
	ConversationId: '',
	EmailMessageId: '',
	InternetMessageId: '',
	WebLink: '',
	Detail: '',
	...more
});

const auditTables: MadeUpExport = {
	AuditEvents: [
		madeUpEvent('mu-audit-1', '1', '2026-11-02', {
			Pathway: 'Client',
			ProjectId: alderRowId,
			RecordType: '0',
			RecordId: 'mu-request-1',
			RecordReference: 'RFI-001',
			EmailMessageId: 'mu-message-1',
			Detail: 'Made-up email linked to RFI-001.'
		}),
		madeUpEvent('mu-audit-2', '13', '2026-11-03', { Pathway: 'Client', ProjectId: alderRowId, EmailMessageId: 'mu-message-2', Detail: 'Made-up reply sent to the architect.' }),
		madeUpEvent('mu-audit-3', '1', '2026-11-04', {
			Pathway: 'Subcontractor',
			RecordType: '10',
			RecordId: 'subcontractor-comms-chase',
			RecordReference: 'SubComms-Chase',
			EmailMessageId: 'mu-message-3',
			Detail: 'Made-up email linked to SubComms-Chase.'
		}),
		madeUpEvent('mu-audit-4', '1', '2026-11-05', {
			Pathway: 'Supplier',
			RecordType: '17',
			RecordId: 'supplier-comms-finishes',
			RecordReference: 'SupComms-Fin',
			EmailMessageId: 'mu-message-4',
			Detail: 'Made-up email linked to SupComms-Fin.'
		}),
		madeUpEvent('mu-audit-5', '12', '2026-11-06', { ProjectId: alderRowId, RecordReference: 'VR-001', Detail: 'Made-up line moved from MU-A to MU-B.' })
	]
};

const registerItem = (itemId: string, kind: string, name: string, more: Record<string, string>) => ({
	RegisterItemId: itemId,
	Kind: kind,
	Name: name,
	Counterparty: '',
	Reference: '',
	OwnerEmail: '',
	Cost: '0',
	BillingCycle: '',
	KeyDate: '',
	SecondaryDate: '',
	Notes: '',
	IsActive: 'true',
	CreatedByEmail: 'office@made-up.example',
	CreatedAt: keptMoment('2026-01-05'),
	...more
});

const registerTables: MadeUpExport = {
	CompanyRegisterItems: [
		registerItem('mu-register-1', '0', 'Made-up public liability', { Counterparty: 'Made-up Insurer', Reference: 'MU-PL-1', Cost: '1480', BillingCycle: 'Yearly', KeyDate: keptMoment('2026-12-20') }),
		registerItem('mu-register-2', '0', 'Made-up contract works', { Counterparty: 'Made-up Insurer', KeyDate: keptMoment('2026-12-01') }),
		registerItem('mu-register-3', '0', 'Made-up old policy', { IsActive: 'false' }),
		registerItem('mu-register-4', '2', 'Made-up Transit', { Counterparty: 'Made-up driver', Reference: 'MU21 VAN', KeyDate: keptMoment('2027-06-01') })
	]
};

/** The archive's project keeping a made-up export with emails filed on every pathway, a finance recode and the company registers. */
export function jbbArchiveCommunicationsHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...auditTables, ...registerTables });
}
