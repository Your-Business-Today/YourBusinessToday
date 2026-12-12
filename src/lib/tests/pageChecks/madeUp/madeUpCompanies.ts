import { madeUpColleagueId, madeUpOrganisationId } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import type { MadeUpRow } from '../standIn/madeUpData';

/** A made-up company on the organisation's register, as far as a register page tells one from another. */
export type MadeUpCompany = { id: string; name: string; stage: string; contactName: string; leadSource: string; ownerId: string | null };

export const madeUpLeads: MadeUpCompany[] = [
	{
		id: '44444444-4444-4444-8444-000000000001',
		name: 'Alder & Finch Joinery',
		stage: 'lead',
		contactName: 'Morgan Alder',
		leadSource: 'website',
		ownerId: madeUpViewer.id
	},
	{
		id: '44444444-4444-4444-8444-000000000002',
		name: 'Brightwater Dental Laboratory',
		stage: 'prospect',
		contactName: 'Imani Okafor',
		leadSource: 'research',
		ownerId: madeUpColleagueId
	},
	{
		id: '44444444-4444-4444-8444-000000000003',
		name: 'Castle Street Scaffolding and Access Hire (North West) Limited',
		stage: 'lead',
		contactName: '',
		leadSource: 'companies_house',
		ownerId: null
	},
	{
		id: '44444444-4444-4444-8444-000000000004',
		name: 'Dovecote Surveyors',
		stage: 'lost',
		contactName: 'Tom Reyes',
		leadSource: 'network',
		ownerId: madeUpViewer.id
	}
];

export const madeUpClients: MadeUpCompany[] = [
	{
		id: '55555555-5555-4555-8555-000000000001',
		name: 'Elm Row Property Care',
		stage: 'client',
		contactName: 'Hannah Whitlock',
		leadSource: 'staff',
		ownerId: madeUpViewer.id
	},
	{
		id: '55555555-5555-4555-8555-000000000002',
		name: 'Fernhill Passive Fire Protection and Compartmentation Services',
		stage: 'client',
		contactName: 'Dev Malhotra',
		leadSource: 'network',
		ownerId: madeUpColleagueId
	},
	{ id: '55555555-5555-4555-8555-000000000003', name: 'Gable End Roofing', stage: 'dormant', contactName: '', leadSource: 'website', ownerId: null }
];

/** The company as the clients table answers it, with its first contact and no projects yet. */
export function companyRow(company: MadeUpCompany): MadeUpRow {
	const { contactName } = company;
	return {
		id: company.id,
		name: company.name,
		website: '',
		address: '',
		lifecycle_stage: company.stage,
		lead_source: company.leadSource,
		owner_id: company.ownerId,
		kept_by_organisation_id: madeUpOrganisationId,
		parent_client_id: null,
		is_archived: false,
		created_at: '2026-11-02T10:15:00Z',
		client_contacts: contactName === '' ? [] : [{ is_primary: true, people: { name: contactName } }],
		projects: []
	};
}
