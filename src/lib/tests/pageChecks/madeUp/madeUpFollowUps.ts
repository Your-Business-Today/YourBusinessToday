import { madeUpOrganisationId } from './madeUpStaffMember';
import type { MadeUpCompany } from './madeUpCompanies';
import type { MadeUpRow } from '../standIn/madeUpData';

const hoursInADay = 24;
const millisecondsInAnHour = 3_600_000;
const lengthOfADate = 10;

/** The date this many days before today, as the database writes a date, so a made-up step stays overdue whenever the check runs. */
export function dateDaysAgo(days: number): string {
	const then = new Date(Date.now() - days * hoursInADay * millisecondsInAnHour);
	return then.toISOString().slice(0, lengthOfADate);
}

/** A person at a made-up company whose next step fell due some days ago. */
export function followUpRow(company: MadeUpCompany, nextAction: string, daysOverdue: number): MadeUpRow {
	return {
		id: company.id.replace(/^.{8}/, '66666666'),
		name: company.contactName,
		email: 'contact@example.test',
		phone: '',
		lead_source: company.leadSource,
		created_at: '2026-11-02T10:15:00Z',
		next_action: nextAction,
		next_action_due: dateDaysAgo(daysOverdue),
		client_contacts: [
			{ clients: { id: company.id, name: company.name, lifecycle_stage: company.stage, kept_by_organisation_id: madeUpOrganisationId } }
		]
	};
}
