import type { ExpenseItemId } from '../expenses/expenseItems';
import type { Choice } from './refundWordingType';

export type MileageRatesWording = { firstRate: string; firstMiles: string; laterRate: string };

export type ExpensesWording = {
	heading: string;
	lead: string;
	tradeLabel: string;
	forYourTrade: string;
	everyTrade: string;
	gettingToSite: string;
	perYear: string;
	milesLabel: string;
	milesHint: (rates: MileageRatesWording) => string;
	milesUnit: string;
	items: Record<ExpenseItemId, Choice>;
	total: string;
	typeToSee: string;
	mileageRow: string;
	mileageDetail: (miles: string) => string;
	saved: string;
	savedDetail: (pay: string, payFrom: string) => string;
	payFromAnswer: string;
	payFromGuess: string;
	mileageAndVan: string;
	mileageAndVanDetail: string;
	tradingAllowance: string;
	tradingAllowanceDetail: (allowance: string, saving: string) => string;
	limitedCompany: string;
	useInRefundCheck: (total: string) => string;
	privateShare: string;
	notAllowedHeading: string;
	notAllowed: string[];
	keepRecords: (years: number) => string;
	govukLink: string;
};
