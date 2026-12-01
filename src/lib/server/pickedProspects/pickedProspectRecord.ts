import type { AccountsReading } from '$lib/data/accountsReadingRules';
import type { EmailFinding, PickedFigures } from '$lib/data/pickedProspects/pickedProspect';

/** One row of picked_prospects: the firm by number, the figures it was picked on and what was found of its email. */
export type PickedProspectRow = PickedFigures & EmailFinding & { companyNumber: string; pickedAt: string };

export const pickedProspectColumns = 'company_number, cash, average_employees, accounts_made_up_to, picked_at, email, email_source_url, email_searched_at';

export function parsePickedProspectRow(row: Record<string, unknown>): PickedProspectRow {
	return {
		companyNumber: row.company_number as string,
		cash: Number(row.cash),
		averageEmployees: Number(row.average_employees),
		accountsMadeUpTo: (row.accounts_made_up_to ?? null) as string | null,
		pickedAt: row.picked_at as string,
		email: (row.email ?? '') as string,
		emailSourceUrl: (row.email_source_url ?? '') as string,
		emailSearchedAt: (row.email_searched_at ?? null) as string | null
	};
}

/** The row a reading in the band becomes when its company is picked; the band has already been checked by the query. */
export function pickedRowOf(reading: AccountsReading): Record<string, unknown> {
	return {
		company_number: reading.companyNumber,
		cash: reading.cash,
		average_employees: reading.averageEmployees,
		accounts_made_up_to: reading.madeUpTo
	};
}
