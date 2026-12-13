import type { ArchivedRequest } from './archivedRequest';

type ReferenceKey = { prefix: string; number: number };

const lastPlace = '￿';
const unnumbered = Number.MAX_SAFE_INTEGER;
const separator = '-';
const leadingDigits = /^\d+/;

/** The requests in the register's order: by the letters of their reference, then its number, then the reference itself. */
export function inRegisterOrder<Request extends ArchivedRequest>(requests: Request[]): Request[] {
	return [...requests].sort(byReference);
}

/** The letters and number of a reference, RFI-049 reading as RFI and 49; a blank one sorts last. */
export function referenceKeyOf(reference: string): ReferenceKey {
	if (reference.trim() === '') return { prefix: lastPlace, number: unnumbered };
	const dashAt = reference.indexOf(separator);
	if (dashAt < 0) return { prefix: reference, number: unnumbered };
	const digits = reference.slice(dashAt + 1).match(leadingDigits);
	if (digits === null) return { prefix: reference, number: unnumbered };
	return { prefix: reference.slice(0, dashAt), number: Number(digits[0]) };
}

function byReference(first: ArchivedRequest, second: ArchivedRequest): number {
	const firstKey = referenceKeyOf(first.keptReference);
	const secondKey = referenceKeyOf(second.keptReference);
	const prefixOrder = ordinalIgnoringCase(firstKey.prefix, secondKey.prefix);
	if (prefixOrder !== 0) return prefixOrder;
	if (firstKey.number !== secondKey.number) return firstKey.number - secondKey.number;
	return ordinalIgnoringCase(first.keptReference, second.keptReference);
}

function ordinalIgnoringCase(first: string, second: string): number {
	const firstUpper = first.toUpperCase();
	const secondUpper = second.toUpperCase();
	if (firstUpper === secondUpper) return 0;
	return firstUpper < secondUpper ? -1 : 1;
}
