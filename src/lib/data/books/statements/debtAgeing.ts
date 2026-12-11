import { sumMoney } from '$lib/data/books/money';
import type { StatementLine } from './supplierStatement';

/** How the statement's invoices fall by age on its day: within 30 days, 31 to 60, 61 to 90, and older. */
export type DebtAgeing = { current: number; over30: number; over60: number; over90: number };

const dayInMilliseconds = 86_400_000;
const ageBands = { over30: 30, over60: 60, over90: 90 } as const;

const daysBetween = (earlier: string, later: string) => Math.round((Date.parse(later) - Date.parse(earlier)) / dayInMilliseconds);

function bandOf(age: number): keyof DebtAgeing {
	if (age > ageBands.over90) return 'over90';
	if (age > ageBands.over60) return 'over60';
	if (age > ageBands.over30) return 'over30';
	return 'current';
}

/** The invoices' amounts by how many days old each was on the statement's day. */
export function debtAgeingOf(invoices: StatementLine[], statementOn: string): DebtAgeing {
	const bands: Record<keyof DebtAgeing, number[]> = { current: [], over30: [], over60: [], over90: [] };
	invoices.forEach((line) => bands[bandOf(daysBetween(line.lineOn, statementOn))].push(line.amount));
	return { current: sumMoney(bands.current), over30: sumMoney(bands.over30), over60: sumMoney(bands.over60), over90: sumMoney(bands.over90) };
}
