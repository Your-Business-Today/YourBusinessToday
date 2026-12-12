import { booksHolding, madeUpChart } from './madeUpBooks';
import { madeUpMoneyIn } from './madeUpBooksMoneyIn';
import { madeUpMoneyOut } from './madeUpBooksMoneyOut';
import { madeUpLoansAndForecast } from './madeUpBooksLoans';
import { madeUpSchedulesAndSnapshots } from './madeUpBooksSchedules';
import type { MadeUpData } from '../standIn/madeUpData';

/** Books in use: a chart, customers and invoices, a cost, a bank statement, a loan, a forecast and its snapshot. */
export function booksInUse(): MadeUpData {
	return booksHolding({
		tables: {
			...madeUpChart,
			...madeUpMoneyIn,
			...madeUpMoneyOut,
			...madeUpLoansAndForecast,
			...madeUpSchedulesAndSnapshots
		}
	});
}

/** Books just switched on: nothing recorded in them yet. */
export function booksNotYetUsed(): MadeUpData {
	return booksHolding({});
}
