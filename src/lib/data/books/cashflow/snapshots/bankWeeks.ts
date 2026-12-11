import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import type { BankAccountSide } from '../../reconciliation/unlinedEntries';
import { differenceOf, fromPence, sumMoney, toPence } from '../../money';

const lastDayOffset = 6;

/** What the bank shows for a week: the money in and out of the Bank account, the difference and the cash at its end. */
export type BankWeek = { weekOf: string; moneyIn: number; moneyOut: number; net: number; closingBalance: number };

const inPence = (side: BankAccountSide) => toPence(side.debit) - toPence(side.credit);

/** Each week's movement on the Bank account, from the sides posted on it, with the cash at the end of each week. */
export function bankWeeksOf(sides: BankAccountSide[], weekStarts: string[]): BankWeek[] {
	return weekStarts.map((weekOf) => {
		const lastDay = isoDateDaysFrom(weekOf, lastDayOffset);
		const inWeek = sides.filter((side) => side.journalDate >= weekOf && side.journalDate <= lastDay);
		const moneyIn = sumMoney(inWeek.map((side) => side.debit));
		const moneyOut = sumMoney(inWeek.map((side) => side.credit));
		const closingPence = sides.filter((side) => side.journalDate <= lastDay).reduce((total, side) => total + inPence(side), 0);
		return { weekOf, moneyIn, moneyOut, net: differenceOf(moneyIn, moneyOut), closingBalance: fromPence(closingPence) };
	});
}
