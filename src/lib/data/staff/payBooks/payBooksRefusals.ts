import { payAccountInput, payAccountLabels, type PayAccountName } from './payAccounts';

/** Why staff pay is refused a place in the books, each naming its field or the rule it breaks. */
export const payBooksRefusals = {
	notADirector: 'Only a sitting director chooses the pay accounts and posts staff pay to the books.',
	accountId: (name: PayAccountName) =>
		`${payAccountInput(name)} is the id of a ledger account, as read_chart_of_accounts gives it: ${payAccountLabels[name]}.`,
	notInChart: (name: PayAccountName) => `${payAccountInput(name)} is not an account in this organisation's chart, or it is archived.`,
	wrongType: (name: PayAccountName, accountType: string) =>
		`${payAccountInput(name)} must be ${accountType === 'expense' ? 'an expense' : 'a liability'} account.`,
	noAccounts: 'Choose the ledger accounts staff pay posts to first, on the Pay page or with choose_pay_accounts.',
	notApproved: 'That pay period has no approved figures yet, so there is nothing to post.',
	closed: (payDay: string) => `The books are finalised or closed for ${payDay}, the pay day, so the pay journal cannot be posted into them.`
} as const;
