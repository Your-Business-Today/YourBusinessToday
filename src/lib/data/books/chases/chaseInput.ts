import { validateIsoDate } from '$lib/data/books/isoDate';
import { validateMoney } from '$lib/data/books/moneyColumn';
import { validateRecordId } from '$lib/data/isUuid';
import type { ChaseInput } from './chase';
import { chaseLimits, chaseMethods, chaseRefusals, type ChaseMethod } from './chaseRules';

const noAmount = 0;

const isMethod = (method: unknown): method is ChaseMethod => chaseMethods.includes(method as ChaseMethod);
const isLeftOut = (candidate: unknown) => candidate === undefined || candidate === null || candidate === '';

function optionalDay(fieldName: string, candidate: unknown): string | null | { refusal: string } {
	if (isLeftOut(candidate)) return null;
	const refusal = validateIsoDate(fieldName, candidate);
	return refusal === null ? (candidate as string) : { refusal };
}

function promisedAmountOf(candidate: unknown): number | null | { refusal: string } {
	if (isLeftOut(candidate)) return null;
	const amount = validateMoney('promisedAmount', candidate);
	if (typeof amount === 'string') return { refusal: amount };
	if (amount === noAmount) return { refusal: `promisedAmount is above zero; ${candidate} was given.` };
	return amount;
}

function invoiceIdsOf(candidate: unknown): string[] | string {
	if (!Array.isArray(candidate) || candidate.length === 0) return chaseRefusals.noInvoices;
	if (candidate.length > chaseLimits.mostInvoices) return chaseRefusals.tooManyInvoices;
	const ids = [...new Set(candidate.map((id) => String(id ?? '').trim()))];
	const refusal = ids.map((id) => validateRecordId('invoiceIds', id)).find((found) => found !== null);
	return refusal ?? ids;
}

const refusalIn = (values: unknown[]) => values.find((value): value is { refusal: string } => typeof value === 'object' && value !== null && 'refusal' in value);

/** The chase as given, each value checked against its column, or the first refusal naming the field. */
export function readChaseInput(fields: Record<string, unknown>): ChaseInput | string {
	const customerId = String(fields.customerId ?? '');
	const firstRefusal = validateRecordId('customerId', customerId) ?? validateIsoDate('chasedOn', fields.chasedOn);
	if (firstRefusal !== null) return firstRefusal;
	if (!isMethod(fields.method)) return chaseRefusals.methodUnknown;
	const note = String(fields.note ?? '').trim();
	if (note.length > chaseLimits.longestNote) return chaseRefusals.noteTooLong;
	const [promisedAmount, promisedOn, nextChaseOn] = [promisedAmountOf(fields.promisedAmount), optionalDay('promisedOn', fields.promisedOn), optionalDay('nextChaseOn', fields.nextChaseOn)];
	const refused = refusalIn([promisedAmount, promisedOn, nextChaseOn]);
	if (refused !== undefined) return refused.refusal;
	const invoiceIds = invoiceIdsOf(fields.invoiceIds);
	if (typeof invoiceIds === 'string') return invoiceIds;
	const given = { promisedAmount: promisedAmount as number | null, promisedOn: promisedOn as string | null, nextChaseOn: nextChaseOn as string | null };
	return { customerId, chasedOn: fields.chasedOn as string, method: fields.method, note, ...given, invoiceIds };
}
