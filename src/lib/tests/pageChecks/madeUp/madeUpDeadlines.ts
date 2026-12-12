import { madeUpColleagueId, madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const organisationDetails = {
	id: madeUpOrganisationId,
	name: 'Harbour Lane Consulting',
	client_id: null,
	created_at: '2026-01-05T09:00:00Z',
	legal_name: 'Harbour Lane Consulting Limited',
	company_number: '09876543',
	registered_in: 'England and Wales',
	registered_office: '4 Harbour Lane, Bristol',
	data_contact_name: 'Sam Carter',
	data_contact_email: 'privacy@harbourlane.example',
	data_contact_phone: '0117 496 0002',
	data_protection_officer: ''
};

const people = [
	{ id: madeUpViewer.id, display_name: 'Sam Carter', email: madeUpViewer.email, is_manager: true, created_at: '2026-01-05T09:00:00Z' },
	{ id: madeUpColleagueId, display_name: 'Priya Nair', email: 'priya.nair@example.test', is_manager: false, created_at: '2026-03-16T09:00:00Z' }
];

const modulesSwitchedOn = ['sales', 'deadlines'].map((module) => ({ organisation_id: madeUpOrganisationId, module, is_on: true }));

/** A made-up kind of personal data record the organisation keeps, as the privacy notice reads it. */
export function recordKindRow(recordKind: string, retention: string, sharedWith: string): MadeUpRow {
	return { organisation_id: madeUpOrganisationId, record_kind: recordKind, is_kept: true, retention, shared_with: sharedWith };
}

/** What a Deadlines page reads: the staff member's frame, with the organisation's details held and Deadlines switched on. */
export function deadlinesHolding(tables: Record<string, MadeUpRow[]>): MadeUpData {
	const organisationTables = { organisations: [organisationDetails], organisation_modules: modulesSwitchedOn };
	const { functions } = madeUpStaffMember;
	return madeUpTogether(madeUpStaffMember, { tables: { ...organisationTables, ...tables }, functions: { ...functions, organisation_people: people } });
}
