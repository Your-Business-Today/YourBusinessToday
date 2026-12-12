import { companyRow, type MadeUpCompany } from '../madeUp/madeUpCompanies';
import { nothingProspectedYet } from '../madeUp/madeUpProspecting';
import { madeUpStaffMember } from '../madeUp/madeUpStaffMember';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

/** What a register page reads: the staff member's frame, the companies on the register and the people with a step due. */
export function salesRegisterHolding(companies: MadeUpCompany[], peopleToFollowUp: MadeUpRow[]): MadeUpData {
	const tables = { clients: companies.map(companyRow), people: peopleToFollowUp, client_events: [], client_website_checks: [] };
	return madeUpTogether(madeUpStaffMember, nothingProspectedYet, { tables });
}
