import type { ArchivedVariation } from './archivedVariation';
import { keptDateOf, keptPoundsOf, keptTextOf } from './variationReadings';

type Fact = { label: string; value: string };

/** The facts in a variation's Details panel, in the portal's order. */
export function variationFactsOf(variation: ArchivedVariation, selectedSubcontractor: string): Fact[] {
	const { fields } = variation;
	return [
		{ label: 'Reference', value: keptTextOf(fields.Reference) },
		{ label: 'Status', value: variation.statusName },
		{ label: 'Estimated value', value: keptPoundsOf(fields.EstimatedValue ?? '') },
		{ label: 'Selected sub', value: keptTextOf(selectedSubcontractor) },
		{ label: 'Issued', value: keptDateOf(fields.IssuedAt ?? '') },
		...datedOnlyWhenKept('Approved', fields.ApprovedAt ?? ''),
		...datedOnlyWhenKept('Rejected', fields.RejectedAt ?? ''),
		{ label: 'Created', value: keptDateOf(fields.CreatedAt ?? '') }
	];
}

/** The written sections of the variation's document, each with what it said. */
export function variationDocumentOf(variation: ArchivedVariation): Fact[] {
	const { fields } = variation;
	return [
		{ label: 'Description', value: keptTextOf(fields.Description) },
		{ label: 'Commercial basis', value: keptTextOf(fields.CommercialBasis) },
		{ label: 'Programme impact', value: keptTextOf(fields.ProgrammeImpact) },
		{ label: 'Exclusions', value: keptTextOf(fields.Exclusions) }
	];
}

function datedOnlyWhenKept(label: string, isoDate: string): Fact[] {
	if (isoDate === '') return [];
	return [{ label, value: keptDateOf(isoDate) }];
}
