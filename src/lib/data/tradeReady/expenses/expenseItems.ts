import type { Trade } from '../checklistAnswers';
import { tradeExpenses, type TradeExpenseId } from './tradeExpenses';

export type EveryTradeExpenseId = 'tools' | 'ppe' | 'workwear' | 'materials' | 'phone' | 'training' | 'insurance' | 'admin';

export type TravelExpenseId = 'vanRunning' | 'vanBought' | 'parking';

export type ExpenseItemId = EveryTradeExpenseId | TravelExpenseId | TradeExpenseId;

export type ExpenseAmounts = Partial<Record<ExpenseItemId, number>>;

export const everyTradeExpenses: EveryTradeExpenseId[] = ['tools', 'ppe', 'workwear', 'materials', 'phone', 'training', 'insurance', 'admin'];

export const travelExpenses: TravelExpenseId[] = ['vanRunning', 'vanBought', 'parking'];

/** Costs of a vehicle itself, which cannot be claimed for the same vehicle as the mileage rate. */
export const vehicleCosts: ExpenseItemId[] = ['vanRunning', 'vanBought'];

export function expensesShownFor(trade: Trade): ExpenseItemId[] {
	return [...tradeExpenses[trade], ...everyTradeExpenses, ...travelExpenses];
}
