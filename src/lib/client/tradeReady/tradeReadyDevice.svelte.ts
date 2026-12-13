import { readStored, writeStored } from '$lib/client/browserStorage';
import type { ChecklistAnswers } from '$lib/data/tradeReady/checklistAnswers';
import type { TypedRefundFigures } from '$lib/data/tradeReady/checklistBasis';
import type { ItemStatuses } from '$lib/data/tradeReady/checklistRanking';
import type { ChecklistItemId, ItemStatus } from '$lib/data/tradeReady/checklistItemTypes';
import type { DeductionChoice } from '$lib/data/tradeReady/deductionChoices';
import { amountTypedIn } from '$lib/data/tradeReady/tradeReadyFormatting';
import { ExpensesOnDevice } from './expensesOnDevice.svelte';
import { GrossStatusOnDevice } from './grossStatusOnDevice.svelte';
import { InvoiceOnDevice } from './invoiceOnDevice.svelte';
import { MakingTaxDigitalOnDevice } from './makingTaxDigitalOnDevice.svelte';
import { StatementsOnDevice } from './statementsOnDevice.svelte';
import { nothingRemembered, tradeReadyStorageKey, type RememberedTradeReady } from './rememberedTradeReady';

const nothingTyped = nothingRemembered.refundCheck;

/** What the person has typed and ticked, kept on their own device and never sent anywhere. */
export class TradeReadyDevice {
	paid = $state(nothingTyped.paid);
	deductionChoice = $state<DeductionChoice>(nothingTyped.deductionChoice);
	exactDeducted = $state(nothingTyped.exactDeducted);
	isUsingExactDeducted = $state(nothingTyped.isUsingExactDeducted);
	workCosts = $state(nothingTyped.workCosts);
	answers = $state<ChecklistAnswers>({});
	statuses = $state<ItemStatuses>({});
	readonly expenses = new ExpensesOnDevice();
	readonly grossStatus = new GrossStatusOnDevice();
	readonly makingTaxDigital = new MakingTaxDigitalOnDevice();
	readonly invoice = new InvoiceOnDevice();
	readonly statements = new StatementsOnDevice();
	hasRecalled = $state(false);

	recall(): void {
		const remembered = readStored<RememberedTradeReady>('device', tradeReadyStorageKey, nothingRemembered);
		const refundCheck = { ...nothingTyped, ...remembered.refundCheck };
		this.paid = refundCheck.paid;
		this.deductionChoice = refundCheck.deductionChoice;
		this.exactDeducted = refundCheck.exactDeducted;
		this.isUsingExactDeducted = refundCheck.isUsingExactDeducted;
		this.workCosts = refundCheck.workCosts;
		this.answers = { ...remembered.answers };
		this.statuses = { ...remembered.statuses };
		this.recallTools(remembered, refundCheck.paid);
		this.hasRecalled = true;
	}

	remember(): void {
		const { refundCheck, answers, statuses, expenses, grossStatus, makingTaxDigital, invoice, statements } = this;
		const remembered: RememberedTradeReady = {
			refundCheck,
			expenses: expenses.remembered,
			grossStatus: grossStatus.remembered,
			makingTaxDigital: makingTaxDigital.remembered,
			invoice: invoice.remembered,
			statements: statements.remembered,
			answers,
			statuses
		};
		if (this.hasRecalled) writeStored('device', tradeReadyStorageKey, remembered);
	}

	private recallTools(remembered: RememberedTradeReady, paid: string): void {
		const { expenses, grossStatus, makingTaxDigital, invoice, statements } = this;
		expenses.recall({ ...nothingRemembered.expenses, ...remembered.expenses });
		grossStatus.recall({ ...nothingRemembered.grossStatus, ...remembered.grossStatus });
		makingTaxDigital.recall({ ...nothingRemembered.makingTaxDigital, ...remembered.makingTaxDigital }, paid);
		invoice.recall(remembered.invoice ?? {});
		statements.recall({ ...nothingRemembered.statements, ...remembered.statements });
	}

	get refundCheck() {
		const { paid, deductionChoice, exactDeducted, isUsingExactDeducted, workCosts } = this;
		return { paid, deductionChoice, exactDeducted, isUsingExactDeducted, workCosts };
	}

	get typedFigures(): TypedRefundFigures {
		return { paid: amountTypedIn(this.paid), workCosts: amountTypedIn(this.workCosts) };
	}

	get exactDeductedAmount(): number | null {
		if (!this.isUsingExactDeducted) return null;
		return amountTypedIn(this.exactDeducted);
	}

	markItem(id: ChecklistItemId, status: ItemStatus): void {
		const isSameStatus = this.statuses[id] === status;
		this.statuses = { ...this.statuses, [id]: isSameStatus ? undefined : status };
	}

	answer(answers: ChecklistAnswers): void {
		this.answers = { ...this.answers, ...answers };
	}

	forgetAnswers(): void {
		this.answers = {};
	}
}
