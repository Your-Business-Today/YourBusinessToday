import { currentTermsVersion } from '$lib/data/termsVersion';
import { madeUpSessionId, madeUpViewer } from '../standIn/madeUpViewer';
import type { MadeUpData } from '../standIn/madeUpData';

export const madeUpOrganisationId = '22222222-2222-4222-8222-222222222222';
export const madeUpColleagueId = '33333333-3333-4333-8333-333333333333';

const viewerId = madeUpViewer.id;
const people = [
	{ id: viewerId, display_name: 'Sam Carter', email: madeUpViewer.email },
	{ id: madeUpColleagueId, display_name: 'Priya Nair', email: 'priya.nair@example.test' }
];

/**
 * A member of staff who has accepted the terms, has given their emailed second step on this sign-in and works in one
 * organisation with Sales switched on: what the site's frame reads on every signed-in page, before any page reads its own.
 */
export const madeUpStaffMember: MadeUpData = {
	tables: {
		terms_acceptances: [{ account_id: viewerId, terms_version: currentTermsVersion }],
		emailed_second_steps: [{ account_id: viewerId, added_at: '2026-12-13T09:00:00Z' }],
		emailed_second_step_passes: [{ session_id: madeUpSessionId, account_id: viewerId, passed_at: '2026-12-13T09:05:00Z' }],
		profiles: [{ id: viewerId, is_admin: true, is_staff: true, is_restricted: false, display_name: 'Sam Carter' }],
		organisations: [
			{
				id: madeUpOrganisationId,
				name: 'Harbour Lane Consulting',
				client_id: null,
				created_at: '2026-01-05T09:00:00Z',
				is_vat_registered: true,
				vat_number: 'GB123456789',
				default_vat_rate: 'standard'
			}
		],
		organisation_members: [{ organisation_id: madeUpOrganisationId, account_id: viewerId, is_manager: true, added_by: null }],
		organisation_modules: [{ organisation_id: madeUpOrganisationId, module: 'sales', is_on: true }],
		client_contacts: [],
		notifications: [],
		project_members: [],
		projects: []
	},
	functions: { organisation_projects: [], organisation_people: people, staff_directory: people }
};
