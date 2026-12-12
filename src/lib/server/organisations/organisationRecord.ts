import { organisationDetailFields, readEveryDetail } from '$lib/data/organisationDetailGroups';
import type { OrganisationPlace } from '$lib/data/organisationAccess';
import type { OrganisationDetails } from '$lib/data/organisationRules';
import { everyVatRate, vatRates, type VatRate } from '$lib/data/vat/vatRates';

/** The organisation whose books bill this one, or null when nobody bills it. */
export type BilledBy = { billedByOrganisationId: string | null };

/** Whether the organisation is VAT registered and the rate its lines start at (migration 0359); its number is a detail. */
export type VatRegistration = { isVatRegistered: boolean; defaultVatRate: VatRate };

export type Organisation = OrganisationPlace & OrganisationDetails & BilledBy & VatRegistration & { createdAt: string };

function vatRegistrationOf(row: Record<string, unknown>): VatRegistration {
	const rate = row.default_vat_rate as VatRate;
	const defaultVatRate = everyVatRate.includes(rate) ? rate : vatRates.standard;
	return { isVatRegistered: row.is_vat_registered === true, defaultVatRate };
}

/** A detail or biller whose column the row does not carry reads blank, so the page stands before the column is added. */
export function parseOrganisationRecord(row: Record<string, unknown>): Organisation {
	return {
		id: row.id as string,
		name: row.name as string,
		...readEveryDetail((field) => (row[field.column] as string) ?? ''),
		billedByOrganisationId: (row.billed_by_organisation_id as string | undefined) ?? null,
		...vatRegistrationOf(row),
		createdAt: row.created_at as string
	};
}

export function organisationDetailColumns(details: OrganisationDetails): Record<string, string> {
	const columns = organisationDetailFields.map((field) => [field.column, details[field.key]]);
	return { name: details.name, ...Object.fromEntries(columns) };
}
