import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import type { CisReturn, CisReturnLine } from './cisReturn';
import { describeCisRegistration } from './describeCisRegistration';
import { describeTaxMonth } from './taxMonths';

function lineOf(line: CisReturnLine): string {
	const { name, registration, totals } = line;
	const amounts = `gross ${formatPoundsAndPence(totals.gross)}, materials ${formatPoundsAndPence(totals.materials)}, CIS deducted ${formatPoundsAndPence(totals.deduction)}`;
	return `- ${name} (${describeCisRegistration(registration)}): ${amounts}`;
}

function standingOf(cisReturn: CisReturn): string {
	const { filed, returnDueOn } = cisReturn;
	if (filed === null) return `Not yet marked filed; due with HMRC by ${formatBritishDate(returnDueOn)}.`;
	return `Marked filed by ${filed.markedFiledByName} on ${formatUkDateTime(filed.markedFiledAt)}, so the month is locked.`;
}

/** A tax month's CIS300 in words: who was paid, the totals, what is due to HMRC and by when, and whether it is filed. */
export function describeCisReturn(organisationName: string, cisReturn: CisReturn): string {
	const { taxMonth, lines, totals, isNil, paymentDueOn } = cisReturn;
	const opening = `${organisationName}'s CIS300 return for the tax month ${describeTaxMonth(taxMonth)}.`;
	const body = isNil ? ['A nil return: no subcontractor was paid in the month.'] : lines.map(lineOf);
	const due = `CIS due to HMRC: ${formatPoundsAndPence(totals.deduction)}, by ${formatBritishDate(paymentDueOn)} when paid electronically.`;
	return [opening, ...body, due, standingOf(cisReturn)].join('\n');
}
