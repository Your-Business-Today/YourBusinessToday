import { ukClockAt } from '$lib/data/ukClock';
import { loanBudgetPanelsOf } from '$lib/data/books/page/loanBudgetRows';
import { cashflowItemRowsOf, describeCashflowStanding, forecastMonthRowsOf } from '$lib/data/books/page/cashflowRows';
import { readCashflowForecast } from '$lib/server/books/cashflowForecastReading';
import { readCostProjections } from '$lib/server/books/costProjectionReading';
import { costProjectionRowsOf } from '$lib/data/books/page/costProjectionRows';
import { describeMonth } from '$lib/data/books/monthKey';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { pressing } from '$lib/server/books/presses/booksPress';
import { moneyOutPresses } from '$lib/server/books/presses/moneyOutPresses';
import { cashflowWeekPresses } from '$lib/server/books/presses/cashflowWeekPresses';
import { loanBudgetPresses } from '$lib/server/books/presses/loanPresses';
import { readItemCostCentreChoices } from '$lib/server/books/presses/itemCostCentreChoices';
import { readCashflowWeeksOnPage } from '$lib/server/books/cashflowWeeks/cashflowWeeksOnPage';
import { forecastAgainstActualOnPage } from '$lib/server/books/cashflowSnapshots/snapshotsOnPage';
import type { Actions, PageServerLoad } from './$types';

const latestFinishedWeeksShown = 4;

/** The layout has already let the person into the organisation's books, so the service client may read its forecast. */
export const load: PageServerLoad = async ({ parent, url }) => {
	const { booksOrganisation } = await parent();
	const today = ukClockAt(new Date()).date;
	const supabase = supabaseServiceClient();
	const endOfTheForecast = null;
	const [{ forecast, items, loanBudgets }, { byMonth, projections }, weekly, againstActual, itemCostCentres] = await Promise.all([
		readCashflowForecast(supabase, booksOrganisation.id, today),
		readCostProjections(supabase, booksOrganisation.id, today, endOfTheForecast),
		readCashflowWeeksOnPage(supabase, booksOrganisation.id, today, url.searchParams),
		forecastAgainstActualOnPage(supabase, booksOrganisation.id, today),
		readItemCostCentreChoices(supabase, booksOrganisation.id)
	]);
	const { finishedWeeks, forecastStanding, snapshotsHref } = againstActual;
	return {
		...weekly,
		finishedWeeks: finishedWeeks.slice(0, latestFinishedWeeksShown),
		forecastStanding,
		snapshotsHref,
		projections: costProjectionRowsOf(projections),
		projectionMonthInWords: describeMonth(byMonth),
		standing: describeCashflowStanding(forecast, today),
		months: forecastMonthRowsOf(forecast),
		items: cashflowItemRowsOf(items),
		loanBudgets: loanBudgetPanelsOf(loanBudgets),
		itemCostCentres
	};
};

export const actions = {
	addCashflowItem: pressing(moneyOutPresses.addCashflowItem),
	changeCashflowItem: pressing(moneyOutPresses.changeCashflowItem),
	keepItemInCostCentre: pressing(moneyOutPresses.keepItemInCostCentre),
	placeCashflowItem: pressing(cashflowWeekPresses.placeCashflowItem),
	openLoanBudget: pressing(loanBudgetPresses.openLoanBudget),
	changeLoanBudget: pressing(loanBudgetPresses.changeLoanBudget),
	addLoanDraw: pressing(loanBudgetPresses.addLoanDraw),
	addBudgetLine: pressing(loanBudgetPresses.addBudgetLine),
	changeBudgetLine: pressing(loanBudgetPresses.changeBudgetLine),
	approveBudgetLine: pressing(loanBudgetPresses.approveBudgetLine),
	recordLoanSpend: pressing(loanBudgetPresses.recordLoanSpend)
} satisfies Actions;
