import type { McpAction } from '../actionTypes';
import { payslipAction as staffAction } from './payslipActions';
import * as runs from './payBooksRuns';
import * as schemas from './payBooksSchemas';

export const payBooksActions: McpAction[] = [
	staffAction({
		name: 'read_pay_accounts',
		isWrite: false,
		summary: 'read the ledger accounts staff pay posts to, and the expense and liability accounts it may post to instead; directors only',
		inputSchema: schemas.organisationOnly,
		run: runs.showPayAccounts
	}),
	staffAction({
		name: 'choose_pay_accounts',
		isWrite: true,
		summary: 'choose the ledger accounts staff pay posts to: expense accounts for the costs, liabilities for what is owed; directors only',
		inputSchema: schemas.payAccountsChoice,
		run: runs.keepPayAccounts
	}),
	staffAction({
		name: 'post_pay_journal',
		isWrite: true,
		summary:
			"post a period's approved pay to the books, reversing what an earlier filing posted; approval already posts it once the accounts are chosen; directors only",
		inputSchema: schemas.periodToPost,
		run: runs.postPayToBooks
	})
];
