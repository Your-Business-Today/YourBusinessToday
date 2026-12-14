import type { Trade } from '$lib/data/tradeReady/checklistAnswers';
import type { ExpenseAmounts, ExpenseItemId } from '$lib/data/tradeReady/expenses/expenseItems';
import { amountTypedIn } from '$lib/data/tradeReady/tradeReadyFormatting';
import type { RememberedExpenses } from './rememberedTradeReady';

/** The yearly costs typed into expenses by trade, kept on the person's own device. */
export class ExpensesOnDevice {
	trade = $state<Trade | undefined>(undefined);
	amounts = $state<Partial<Record<ExpenseItemId, string>>>({});
	miles = $state('');

	recall(remembered: RememberedExpenses): void {
		this.trade = remembered.trade;
		this.amounts = { ...remembered.amounts };
		this.miles = remembered.miles;
	}

	get remembered(): RememberedExpenses {
		const { trade, amounts, miles } = this;
		return { trade, amounts, miles };
	}

	get typedAmounts(): ExpenseAmounts {
		const typed = Object.entries(this.amounts).map(([id, amount]) => [id, amountTypedIn(amount ?? '') ?? 0]);
		return Object.fromEntries(typed);
	}

	get typedMiles(): number {
		return amountTypedIn(this.miles) ?? 0;
	}

	amountOf(id: ExpenseItemId): string {
		return this.amounts[id] ?? '';
	}

	type(id: ExpenseItemId, amount: string): void {
		this.amounts = { ...this.amounts, [id]: amount };
	}
}
