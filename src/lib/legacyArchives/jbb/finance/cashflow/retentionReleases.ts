import { numberOf } from '../../labour/labourFigures';
import type { KeptRow } from '../../financials/financialsExport';
import { addMonths, isoDateOf, utcDayOf } from '../../projects/utcDays';

/** One retention release: what it is forecast at, or what was confirmed, and when it falls due. */
export type RetentionRelease = { amount: number; dueOn: string; isConfirmed: boolean; confirmedOn: string };

const wholePercent = 100;

/** A kept day as yyyy-mm-dd; '' where none was kept. */
export function keptDateOf(kept: string | undefined): string {
	const text = (kept ?? '').trim();
	if (text === '') return '';
	return isoDateOf(utcDayOf(text));
}

/** The practical completion the releases hang from: the actual date, else the forecast. */
export function practicalCompletionOf(terms: KeptRow): string {
	return keptDateOf(terms.PracticalCompletionActualAt) || keptDateOf(terms.PracticalCompletionAt);
}

/** The first release: confirmed at its frozen amount, else its percent of the revised contract sum, due at practical completion. */
export function completionReleaseOf(terms: KeptRow, revisedSum: number): RetentionRelease {
	const confirmedOn = keptDateOf(terms.CompletionReleaseConfirmedAt);
	const isConfirmed = confirmedOn !== '';
	const forecast = (revisedSum * numberOf(terms.CompletionReleasePercent)) / wholePercent;
	const amount = isConfirmed ? numberOf(terms.CompletionReleaseAmount) : forecast;
	return { amount, dueOn: practicalCompletionOf(terms), isConfirmed, confirmedOn };
}

/** The final release: confirmed at its frozen amount, else what the first release leaves of the whole pot, due at the end of the defects period. */
export function finalReleaseOf(terms: KeptRow, revisedSum: number, completion: RetentionRelease): RetentionRelease {
	const confirmedOn = keptDateOf(terms.FinalReleaseConfirmedAt);
	const isConfirmed = confirmedOn !== '';
	const forecast = wholePotOf(terms, revisedSum, completion) - completion.amount;
	const amount = isConfirmed ? numberOf(terms.FinalReleaseAmount) : forecast;
	return { amount, dueOn: endOfDefectsOf(terms), isConfirmed, confirmedOn };
}

function wholePotOf(terms: KeptRow, revisedSum: number, completion: RetentionRelease): number {
	const retentionPercent = numberOf(terms.RetentionPercent);
	const completionPercent = numberOf(terms.CompletionReleasePercent);
	const isStatedByTheRelease = revisedSum <= 0 && completion.isConfirmed && completionPercent > 0;
	if (!isStatedByTheRelease) return (revisedSum * retentionPercent) / wholePercent;
	return (completion.amount * retentionPercent) / completionPercent;
}

/** The end of the defects period, or the making good certified, whichever is earlier; '' with neither. */
export function endOfDefectsOf(terms: KeptRow): string {
	const completion = practicalCompletionOf(terms);
	const makingGood = keptDateOf(terms.MakingGoodCertifiedAt);
	const months = numberOf(terms.DefectsPeriodMonths);
	const periodEnds = completion === '' ? '' : isoDateOf(addMonths(utcDayOf(completion), months));
	if (makingGood === '') return periodEnds;
	if (periodEnds === '') return makingGood;
	return makingGood < periodEnds ? makingGood : periodEnds;
}
