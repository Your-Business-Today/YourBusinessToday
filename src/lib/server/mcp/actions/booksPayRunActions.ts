import { describePayRunDraft, describePayRuns, describeRunningTotals } from '$lib/data/books/payRuns/describePayRuns';
import { drawUpPayRun, readPayRunDraft } from '$lib/server/books/payRuns/drawUpPayRun';
import { findPayRuns } from '$lib/server/books/payRuns/payRunRecords';
import { payRunFields } from '$lib/server/books/payRuns/payRunFields';
import { withdrawRun } from '$lib/server/books/payRuns/withdrawRun';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readText, readTextList, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';

const { payOn, payees, payRunId } = payRunFields;
const organisationId = booksOrganisationField;

export const booksPayRunActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_pay_run_draft',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list, by payee, an organisation's approved bills due by a day that are not already in a pay run, to tick for a run",
		guidance: 'Read each payee and its total to the person, and ask which to tick. A held or unapproved bill is never listed.',
		inputSchema: objectSchema({ organisationId, payOn }, ['organisationId', 'payOn']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () =>
				describePayRunDraft(organisation.name, await readPayRunDraft(caller.supabase, organisation.id, readText(input, 'payOn')))
			)
	}),
	moduleAction('books', {
		name: 'draw_up_pay_run',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "draw up a pay run on a day from the payees the person ticks: each one's approved bills due by then; nothing is paid until a director approves it",
		guidance: 'Draw it up only with the payees the person ticked, after read_pay_run_draft. Say what the run pays and what is left to pay.',
		inputSchema: objectSchema({ organisationId, payOn, payees }, ['organisationId', 'payOn', 'payees']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const asked = { organisationId: organisation.id, payOn: readText(input, 'payOn'), payees: readTextList(input, 'payees'), accountId: caller.accountId };
				const totals = await drawUpPayRun(caller.supabase, asked);
				return `Drew up the pay run. ${describeRunningTotals(totals)} Nothing is paid until a director approves it.`;
			})
	}),
	moduleAction('books', {
		name: 'list_pay_runs',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list an organisation's pay runs, the latest day first, each with what it pays and where it stands",
		guidance: 'Give the person each run as the answer names it.',
		inputSchema: objectSchema({ organisationId }, ['organisationId']),
		run: async (caller, _input, organisation) => describePayRuns(organisation.name, await findPayRuns(caller.supabase, organisation.id))
	}),
	moduleAction('books', {
		name: 'withdraw_pay_run',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'withdraw a pay run that is still drawn up, so its bills go back on the list for another run',
		guidance: 'Withdraw only the run the person names, after reading it back to them.',
		inputSchema: objectSchema({ organisationId, payRunId }, ['organisationId', 'payRunId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.changing, async () => {
				await withdrawRun(caller.supabase, organisation.id, input.payRunId);
				return 'Withdrew the pay run; its bills are back on the list for another run.';
			})
	})
];
