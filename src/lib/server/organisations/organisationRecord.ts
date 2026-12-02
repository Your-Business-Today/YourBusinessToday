import { organisationDetailFields, readEveryDetail } from '$lib/data/organisationDetailGroups';
import type { OrganisationPlace } from '$lib/data/organisationAccess';
import type { OrganisationDetails } from '$lib/data/organisationRules';

/** The organisation whose books bill this one, or null when nobody bills it. */
export type BilledBy = { billedByOrganisationId: string | null };

export type Organisation = OrganisationPlace & OrganisationDetails & BilledBy & { createdAt: string };

/** A detail or biller whose column the row does not carry reads blank, so the page stands before the column is added. */
export function parseOrganisationRecord(row: Record<string, unknown>): Organisation {
	return {
		id: row.id as string,
		name: row.name as string,
		...readEveryDetail((field) => (row[field.column] as string) ?? ''),
		billedByOrganisationId: (row.billed_by_organisation_id as string | undefined) ?? null,
		createdAt: row.created_at as string
	};
}

export function organisationDetailColumns(details: OrganisationDetails): Record<string, string> {
	const columns = organisationDetailFields.map((field) => [field.column, details[field.key]]);
	return { name: details.name, ...Object.fromEntries(columns) };
}
