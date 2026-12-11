import { booksCostsPathOf } from './booksPaths';

const mappingSegment = 'mapping';

/** The costs not yet fully mapped to the invoices they earned. */
export function costsToMapPathOf(organisationId: string): string {
	return `${booksCostsPathOf(organisationId)}/${mappingSegment}`;
}

/** One cost, mapped to the invoices it earned. */
export function costMappingPathOf(organisationId: string, expenseId: string): string {
	return `${booksCostsPathOf(organisationId)}/${expenseId}`;
}
