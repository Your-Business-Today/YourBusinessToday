import { longestPayee } from '$lib/data/books/payRuns/payRunRules';

const textField = (description: string) => ({ type: 'string', description });

/** The fields the pay run actions take, kept beside the door that checks them. */
export const payRunFields = {
	payOn: textField('The day the run pays on, as the person said it, written as 2026-12-18; bills due by then are listed'),
	payees: {
		type: 'array',
		description: 'The payees whose approved bills go in the run, each by name as read_pay_run_draft gives it',
		items: { type: 'string', maxLength: longestPayee }
	},
	payRunId: textField('The pay run, by its id as list_pay_runs gives it')
};
