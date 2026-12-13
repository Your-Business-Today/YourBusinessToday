import { roundToPence } from '$lib/data/books/money';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { amountTypedIn } from '../tradeReadyFormatting';
import type { StatementEntry } from './statementEntry';

export type DeductionMatch = 'checksOut' | 'unregisteredRate' | 'offTheRate';

export type DeductionCheck = { match: DeductionMatch; rate: number; expected: number };

export const deductionMatches = {
	checksOut: 'checksOut',
	unregisteredRate: 'unregisteredRate',
	offTheRate: 'offTheRate'
} as const satisfies Record<DeductionMatch, DeductionMatch>;

const poundsOfRoundingAllowed = 1;

/** Whether the CIS on a statement is the rate on the gross less materials, within a pound of rounding. */
export function deductionCheckOf(entry: StatementEntry, rules: TaxYearRules): DeductionCheck {
	const { registeredRate, unregisteredRate } = rules.constructionIndustryScheme;
	const labour = Math.max(0, (amountTypedIn(entry.gross) ?? 0) - (amountTypedIn(entry.materials) ?? 0));
	const taken = amountTypedIn(entry.cis) ?? 0;
	const isAt = (rate: number) => Math.abs(labour * rate - taken) <= poundsOfRoundingAllowed;
	const expected = roundToPence(labour * registeredRate);
	if (isAt(registeredRate)) return { match: deductionMatches.checksOut, rate: registeredRate, expected };
	if (isAt(unregisteredRate)) return { match: deductionMatches.unregisteredRate, rate: unregisteredRate, expected };
	return { match: deductionMatches.offTheRate, rate: registeredRate, expected };
}
