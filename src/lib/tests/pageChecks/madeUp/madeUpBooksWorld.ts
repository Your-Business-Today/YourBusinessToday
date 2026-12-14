import { booksHolding, madeUpChart } from './madeUpBooks';
import { madeUpMoneyIn } from './madeUpBooksMoneyIn';
import { madeUpMoneyOut } from './madeUpBooksMoneyOut';
import { madeUpLoansAndForecast } from './madeUpBooksLoans';
import { madeUpSchedulesAndSnapshots } from './madeUpBooksSchedules';
import { madeUpCisSubcontractors } from './madeUpBooksCis';
import type { MadeUpData } from '../standIn/madeUpData';

/** Books in use: a chart, customers and invoices, a cost, a bank statement, a subcontractor, a loan, a forecast and its snapshot. */
export function booksInUse(): MadeUpData {
	return booksHolding({
		tables: {
			...madeUpChart,
			...madeUpMoneyIn,
			...madeUpMoneyOut,
			...madeUpCisSubcontractors,
			books_suppliers: [...madeUpMoneyOut.books_suppliers, ...madeUpCisSubcontractors.books_suppliers],
			books_expenses: [...madeUpMoneyOut.books_expenses, ...madeUpCisSubcontractors.books_expenses],
			...madeUpLoansAndForecast,
			...madeUpSchedulesAndSnapshots
		}
	});
}

/** Books just switched on: nothing recorded in them yet. */
export function booksNotYetUsed(): MadeUpData {
	return booksHolding({});
}
