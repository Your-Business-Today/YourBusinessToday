import { formatBritishDate } from '../britishDate';
import { formatPounds } from '../filedFigures';
import type { SummaryPoint } from './prospectSummary';

/**
 * The figures a firm is ranked on, from its latest filed accounts and the Companies House register: read where they
 * are kept, never copied. A figure its accounts do not state is null.
 */
export type KeyFinancials = {
	cash: number | null;
	netAssets: number | null;
	currentAssets: number | null;
	creditors: number | null;
	averageEmployees: number | null;
	accountsMadeUpTo: string | null;
	incorporatedOn: string;
	sicCodes: string[];
};

const notStated = 'Not stated';

function pounds(amount: number | null): string {
	return amount === null ? notStated : formatPounds(amount);
}

function owed(creditors: number | null): string {
	return creditors === null ? notStated : formatPounds(Math.abs(creditors));
}

function headcount(averageEmployees: number | null): string {
	return averageEmployees === null ? notStated : String(averageEmployees);
}

function dateOrNotStated(isoDate: string | null): string {
	const isMissing = isoDate === null || isoDate === '';
	return isMissing ? notStated : formatBritishDate(isoDate);
}

/** The figures in the order the card and a Claude read them, each said as "£786k" or "Not stated". */
export function financialPointsOf(financials: KeyFinancials): SummaryPoint[] {
	const { sicCodes } = financials;
	return [
		{ label: 'Cash at bank', value: pounds(financials.cash) },
		{ label: 'Net assets', value: pounds(financials.netAssets) },
		{ label: 'Current assets', value: pounds(financials.currentAssets) },
		{ label: 'Creditors', value: owed(financials.creditors) },
		{ label: 'Staff', value: headcount(financials.averageEmployees) },
		{ label: 'Accounts made up to', value: dateOrNotStated(financials.accountsMadeUpTo) },
		{ label: 'Incorporated', value: dateOrNotStated(financials.incorporatedOn) },
		{ label: 'SIC codes', value: sicCodes.length === 0 ? notStated : sicCodes.join(', ') }
	];
}

/** The figures as a Claude reads them, on one line. */
export function describeFinancials(financials: KeyFinancials): string {
	const points = financialPointsOf(financials).map(({ label, value }) => `${label} ${value}`);
	return `Its key financials, from its latest filed accounts: ${points.join(' · ')}.`;
}
