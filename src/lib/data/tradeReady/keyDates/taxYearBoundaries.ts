import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { localDateFrom } from '$lib/data/taxCalculator/taxDates';
import { isoDateOf } from '../tradeReadyFormatting';
import type { KeyDate } from './keyDates';

/** The last day of the rule file's tax year and the first day of the next, a year on from the day it starts. */
export function taxYearBoundariesFor(rules: TaxYearRules): KeyDate[] {
	const { taxYear, startsOn, filingDeadlines } = rules;
	const { sourceUrl } = filingDeadlines;
	const nextYearStarts = localDateFrom(startsOn);
	nextYearStarts.setFullYear(nextYearStarts.getFullYear() + 1);
	const yearEnds = new Date(nextYearStarts);
	yearEnds.setDate(yearEnds.getDate() - 1);
	return [
		{ kind: 'taxYearEnds', dueOn: isoDateOf(yearEnds), taxYear, sourceUrl },
		{
			kind: 'taxYearStarts',
			dueOn: isoDateOf(nextYearStarts),
			taxYear,
			sourceUrl
		}
	];
}
