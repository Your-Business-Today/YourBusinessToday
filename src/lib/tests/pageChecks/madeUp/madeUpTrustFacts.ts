import { madeUpViewer } from '../standIn/madeUpViewer';
import type { MadeUpData } from '../standIn/madeUpData';
import { madeUpStaffMember } from './madeUpStaffMember';

const firePortalId = '44444444-4444-4444-8444-444444444444';
const propertyPortalId = '55555555-5555-4555-8555-555555555555';

const runningPortals = [
	{ id: firePortalId, name: 'Made Up Fire Portal', project_type: 'customer_portal', status: 'maintenance' },
	{ id: propertyPortalId, name: 'Made Up Property Portal', project_type: 'customer_portal', status: 'building' }
];

const recordedFact = {
	key: 'ico_registration',
	statement: 'Registered with the ICO under number ZZ000000',
	evidence_address: 'https://ico.org.uk/made-up-entry',
	last_checked_on: '2026-12-08',
	lapses_on: null
};

const recordedProviders = {
	project_id: firePortalId,
	statement: 'Xero: invoices and contacts, in the United States. Microsoft 365: the shared mailboxes, in the UK.',
	evidence_address: null,
	last_checked_on: '2026-12-15',
	lapses_on: '2027-03-15',
	recorded_by: madeUpViewer.id
};

/** An administrator with one trust fact recorded and two running client portals, one with its providers recorded. */
export function trustFactsHolding(isRecorded: boolean): MadeUpData {
	return {
		...madeUpStaffMember,
		tables: {
			...madeUpStaffMember.tables,
			projects: isRecorded ? runningPortals : [],
			trust_facts: isRecorded ? [recordedFact] : [],
			portal_providers: isRecorded ? [recordedProviders] : []
		}
	};
}
