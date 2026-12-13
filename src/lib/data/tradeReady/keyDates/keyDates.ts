import { paymentsOnAccountRules } from '$lib/data/taxCalculator/sharedRules';
import { daysBetween, localDateFrom } from '$lib/data/taxCalculator/taxDates';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { rulesFor, taxYearNames } from '$lib/data/taxCalculator/taxYearRules';
import { isoDateOf } from '../tradeReadyFormatting';
import { taxYearBoundariesFor } from './taxYearBoundaries';

export type KeyDateKind =
	| 'register'
	| 'paperReturn'
	| 'payThroughTaxCode'
	| 'onlineReturn'
	| 'secondPaymentOnAccount'
	| 'quarterlyUpdate'
	| 'taxYearEnds'
	| 'taxYearStarts';

export type KeyDate = {
	kind: KeyDateKind;
	dueOn: string;
	taxYear: string;
	sourceUrl: string;
	periodEndsOn?: string;
};

export type KeyDateAhead = KeyDate & { daysAway: number };

export const quarterlyUpdateKind: KeyDateKind = 'quarterlyUpdate';

/** Every date in the rule files from today on, soonest first, leaving out Making Tax Digital updates for someone not in it. */
export function keyDatesAfter(today: Date, isInMakingTaxDigital: boolean): KeyDateAhead[] {
	const startOfToday = localDateFrom(isoDateOf(today));
	const everyDate = taxYearNames.flatMap((taxYear) => keyDatesOf(rulesFor(taxYear)));
	const relevantDates = everyDate.filter((keyDate) => isInMakingTaxDigital || keyDate.kind !== quarterlyUpdateKind);
	const datesAhead = relevantDates.filter((keyDate) => localDateFrom(keyDate.dueOn) >= startOfToday);
	const soonestFirst = datesAhead.sort((earlier, later) => earlier.dueOn.localeCompare(later.dueOn));
	return soonestFirst.map((keyDate) => ({
		...keyDate,
		daysAway: Math.round(daysBetween(startOfToday, localDateFrom(keyDate.dueOn)))
	}));
}

function keyDatesOf(rules: TaxYearRules): KeyDate[] {
	return [...filingDatesOf(rules), ...quarterlyDatesOf(rules), ...taxYearBoundariesFor(rules)];
}

function filingDatesOf(rules: TaxYearRules): KeyDate[] {
	const { taxYear, filingDeadlines } = rules;
	const { registerBy, paperReturnBy, onlineReturnToPayThroughTaxCodeBy, sourceUrl } = filingDeadlines;
	return [
		{ kind: 'register', dueOn: registerBy, taxYear, sourceUrl },
		{ kind: 'paperReturn', dueOn: paperReturnBy, taxYear, sourceUrl },
		{
			kind: 'payThroughTaxCode',
			dueOn: onlineReturnToPayThroughTaxCodeBy,
			taxYear,
			sourceUrl
		},
		{
			kind: 'onlineReturn',
			dueOn: rules.balancingPaymentDueOn,
			taxYear,
			sourceUrl
		},
		{
			kind: 'secondPaymentOnAccount',
			dueOn: rules.secondPaymentOnAccountDueOn,
			taxYear,
			sourceUrl: paymentsOnAccountRules.sourceUrl
		}
	];
}

function quarterlyDatesOf(rules: TaxYearRules): KeyDate[] {
	const { taxYear, quarterlyUpdates } = rules;
	const { updates, sourceUrl } = quarterlyUpdates;
	return updates.map(({ dueOn, periodEndsOn }) => ({
		kind: quarterlyUpdateKind,
		dueOn,
		taxYear,
		sourceUrl,
		periodEndsOn
	}));
}
