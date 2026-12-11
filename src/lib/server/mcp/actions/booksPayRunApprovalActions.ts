import { describePayRun } from '$lib/data/books/payRuns/describePayRuns';
import { formatBritishDate } from '$lib/data/britishDate';
import { validateRecordId } from '$lib/data/isUuid';
import { approvePayRun } from '$lib/server/books/payRuns/approvePayRun';
import { payRunFields } from '$lib/server/books/payRuns/payRunFields';
import { readPayRunInFull } from '$lib/server/books/payRuns/payRunInFull';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';

const schema = objectSchema({ organisationId: booksOrganisationField, payRunId: payRunFields.payRunId }, ['organisationId', 'payRunId']);

const approvingOnlyOnTheirWord =
	'Approve only when the person, a sitting director, says to, after reading the run back to them with read_pay_run. ' +
	'Approving marks every bill in it paid on the run’s day and posts each payment from the bank.';

export const booksPayRunApprovalActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_pay_run',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read one of an organisation's pay runs: its day, who drew it up and approved it, and each bill with whether it is paid",
		guidance: 'Read the run back to the person as the answer gives it.',
		inputSchema: schema,
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const payRunId = readText(input, 'payRunId');
				refuseWhen(validateRecordId('payRunId', payRunId));
				const inFull = await readPayRunInFull(caller.supabase, organisation.id, payRunId);
				if (inFull === null) throw new BooksRefusal(`No pay run ${payRunId} is in this organisation's books; list_pay_runs lists them.`);
				return describePayRun(inFull);
			})
	}),
	moduleAction('books', {
		name: 'approve_pay_run',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'approve a pay run as a sitting director: every bill in it is marked paid on the run’s day and its payment posted in the books',
		guidance: approvingOnlyOnTheirWord,
		inputSchema: schema,
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.posting, async () => {
				const asked = { organisationId: organisation.id, payRunId: input.payRunId, accountId: caller.accountId };
				const { run, paidNow, paidBefore } = await approvePayRun(caller.supabase, asked);
				const before = paidBefore === 0 ? '' : ` ${paidBefore} were paid already.`;
				return `Approved the pay run with your name and the time, and marked ${paidNow} bill(s) paid on ${formatBritishDate(run.payOn)}.${before}`;
			})
	})
];
