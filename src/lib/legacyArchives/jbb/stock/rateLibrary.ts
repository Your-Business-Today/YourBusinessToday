import type { KeptRow } from '../financials/financialsExport';
import { cardDayOf } from '../progress/progressDates';
import { inWholePounds } from '../requests/wholePounds';

/** One rate of the library, as the portal's rate table showed it. */
export type RateRow = { rateId: string; trade: string; description: string; supplier: string; unit: string; rate: string; lastPriced: string };

const staleDays = 60;
const dayInMilliseconds = 86_400_000;

/** The rate library by trade and then description, as the portal listed it. */
export function ratesOf(rates: KeptRow[]): RateRow[] {
	const sorted = [...rates].sort((first, second) => compareRates(first, second));
	return sorted.map(rateRowOf);
}

/** How many rates had gone more than sixty days without pricing on the day the export was taken, as the portal counted stale rates. */
export function staleCountOf(rates: KeptRow[], asAt: string): number {
	const cutOff = Date.parse(asAt) - staleDays * dayInMilliseconds;
	return rates.filter((rate) => Date.parse(rate.LastPricedAt ?? '') < cutOff).length;
}

function compareRates(first: KeptRow, second: KeptRow): number {
	const byTrade = (first.Trade ?? '').localeCompare(second.Trade ?? '');
	if (byTrade !== 0) return byTrade;
	return (first.Description ?? '').localeCompare(second.Description ?? '');
}

function rateRowOf(rate: KeptRow): RateRow {
	const { RateId = '', Trade = '', Description = '', SupplierName = '', Unit = '', Value = '', LastPricedAt = '' } = rate;
	return { rateId: RateId, trade: Trade, description: Description, supplier: SupplierName, unit: Unit, rate: inWholePounds(Value), lastPriced: cardDayOf(LastPricedAt) };
}
