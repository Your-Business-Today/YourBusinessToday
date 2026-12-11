import { validateRecordId } from '$lib/data/isUuid';
import { chaseLimits, chaseRefusals } from './chaseRules';

/** The invoices a chase or a chaser covers, each an id and none twice, or why the list cannot be taken. */
export function invoiceIdsGiven(candidate: unknown): string[] | string {
	if (!Array.isArray(candidate) || candidate.length === 0) return chaseRefusals.noInvoices;
	if (candidate.length > chaseLimits.mostInvoices) return chaseRefusals.tooManyInvoices;
	const ids = [...new Set(candidate.map((id) => String(id ?? '').trim()))];
	return ids.map((id) => validateRecordId('invoiceIds', id)).find((refusal) => refusal !== null) ?? ids;
}
