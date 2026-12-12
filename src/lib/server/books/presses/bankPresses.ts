import { BankRuleKinds } from '$lib/data/books/bankRuleTerms';
import { readPastedStatement } from '$lib/data/books/presses/pastedStatement';
import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

const tickedValue = 'on';

const bankLineOf = (form: FormData) => ({ bankLineId: String(form.get('bankLineId') ?? '') });

/** What every line from the counterparty always is, as the rule form holds it: a cost, or money moving another account. */
function ruleTargetOf(form: FormData): Record<string, unknown> {
	const isCost = form.get('matchedAs') === BankRuleKinds.cost;
	if (isCost) return { cost: typedFieldsOf(form, ['expenseAccountId', 'description', 'costCentreId']) };
	return { account: typedFieldsOf(form, ['accountId', 'description']) };
}

/** The rule as the form holds it, with whether to match the lines already in the books always stated, as the action asks. */
function bankRuleOf(form: FormData): Record<string, unknown> {
	const applyNow = form.get('applyNow') === tickedValue;
	return { ...typedFieldsOf(form, ['counterparty', 'direction']), ...ruleTargetOf(form), applyNow };
}

/** The statement as pasted, with the bank account it is of and whether the rules match its lines, or why a row cannot be read. */
function statementOf(form: FormData): Record<string, unknown> | string {
	const lines = readPastedStatement(String(form.get('statement') ?? ''));
	if (typeof lines === 'string') return lines;
	const applyRules = form.get('applyRules') === tickedValue;
	return { ...typedFieldsOf(form, ['bankAccountCode']), lines, applyRules };
}

/** Each press on the Bank page beside matching, with the connector action it runs and how its form becomes that action's input. */
export const bankPresses = {
	importBankLines: { actionName: 'import_bank_lines', fieldsOf: statementOf },
	unmatchBankLine: { actionName: 'unmatch_bank_line', fieldsOf: bankLineOf },
	deleteBankLine: { actionName: 'delete_bank_lines', fieldsOf: (form) => ({ bankLineIds: [bankLineOf(form).bankLineId] }) },
	setBankRule: { actionName: 'set_bank_rule', fieldsOf: bankRuleOf },
	deleteBankRule: { actionName: 'delete_bank_rule', fieldsOf: (form) => ({ bankRuleId: String(form.get('bankRuleId') ?? '') }) }
} satisfies Record<string, BooksPressDefinition>;
