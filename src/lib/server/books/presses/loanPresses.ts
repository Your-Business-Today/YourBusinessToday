import type { BooksPressDefinition } from './booksPress';
import { countedFieldsOf, typedFieldsOf } from './pressFields';

const loanAccountNames = ['personName', 'relationship'];
const budgetNames = ['title', 'loanAmount', 'repaidTo', 'monthlyRepayment', 'firstRepaymentMonth', 'notes'];
const budgetLineNames = ['purpose', 'amount', 'expectedReturn'];
const spendNames = ['spentOn', 'amount', 'description', 'expenseId'];

const loanAccountOf = (form: FormData) => ({ loanAccountId: String(form.get('loanAccountId') ?? '') });
const loanBudgetOf = (form: FormData) => ({ loanBudgetId: String(form.get('loanBudgetId') ?? '') });
const budgetLineOf = (form: FormData) => ({ budgetLineId: String(form.get('budgetLineId') ?? '') });
const budgetOf = (form: FormData) => ({ ...typedFieldsOf(form, budgetNames), ...countedFieldsOf(form, ['repaymentMonths']) });

/** Each press on the Loans page, with the connector action it runs and how its form becomes that action's input. */
export const loanAccountPresses = {
	openLoanAccount: { actionName: 'open_loan_account', fieldsOf: (form) => typedFieldsOf(form, [...loanAccountNames, 'accountCode']) },
	changeLoanAccount: { actionName: 'update_loan_account', fieldsOf: (form) => ({ ...loanAccountOf(form), ...typedFieldsOf(form, loanAccountNames) }) },
	closeLoanAccount: { actionName: 'update_loan_account', fieldsOf: (form) => ({ ...loanAccountOf(form), isClosed: true }) },
	reopenLoanAccount: { actionName: 'update_loan_account', fieldsOf: (form) => ({ ...loanAccountOf(form), isClosed: false }) }
} satisfies Record<string, BooksPressDefinition>;

/** Each press on a loan budget on the Cashflow page, with the connector action it runs and how its form becomes its input. */
export const loanBudgetPresses = {
	openLoanBudget: { actionName: 'open_loan_budget', fieldsOf: budgetOf },
	changeLoanBudget: { actionName: 'update_loan_budget', fieldsOf: (form) => ({ ...loanBudgetOf(form), ...budgetOf(form) }) },
	addLoanDraw: { actionName: 'add_loan_draw', fieldsOf: (form) => ({ ...loanBudgetOf(form), ...typedFieldsOf(form, ['month', 'amount']) }) },
	addBudgetLine: { actionName: 'add_loan_budget_line', fieldsOf: (form) => ({ ...loanBudgetOf(form), ...typedFieldsOf(form, budgetLineNames) }) },
	changeBudgetLine: { actionName: 'update_loan_budget_line', fieldsOf: (form) => ({ ...budgetLineOf(form), ...typedFieldsOf(form, budgetLineNames) }) },
	approveBudgetLine: { actionName: 'approve_loan_budget_line', fieldsOf: budgetLineOf },
	recordLoanSpend: { actionName: 'record_loan_spend', fieldsOf: (form) => ({ ...budgetLineOf(form), ...typedFieldsOf(form, spendNames) }) }
} satisfies Record<string, BooksPressDefinition>;
