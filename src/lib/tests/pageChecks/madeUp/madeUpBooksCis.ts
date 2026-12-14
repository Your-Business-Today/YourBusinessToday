import { madeUpOrganisationId } from './madeUpStaffMember';
import { dateDaysAgo } from './madeUpFollowUps';
import type { MadeUpData } from '../standIn/madeUpData';

const organisation_id = madeUpOrganisationId;

export const madeUpSubcontractorId = '53535353-5353-4353-8353-000000000002';

/** A subcontractor on the supplier register, verified with HMRC as paid net of 20%. */
export const madeUpCisSubcontractors: MadeUpData['tables'] = {
	books_suppliers: [
		{ id: madeUpSubcontractorId, organisation_id, name: 'Harbour Brickwork', supplier_group: 'subcontractors', email: 'accounts@harbour-brickwork.example' }
	],
	books_cis_subcontractors: [
		{
			supplier_id: madeUpSubcontractorId,
			organisation_id,
			unique_taxpayer_reference: '1234567890',
			verification_number: 'V1234567890',
			deduction_status: 'net',
			verified_on: dateDaysAgo(40),
			kept_at: `${dateDaysAgo(40)}T09:00:00+00:00`
		}
	]
};
