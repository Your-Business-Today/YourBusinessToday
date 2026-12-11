import { ukClockAt } from '$lib/data/ukClock';
import { describeCashflowSnapshot, describeForecastAgainstActual } from '$lib/data/books/cashflow/snapshots/describeCashflowSnapshots';
import { readForecastAgainstActual } from '$lib/server/books/cashflowSnapshots/readForecastAgainstActual';
import { findCashflowSnapshot } from '$lib/server/books/cashflowSnapshots/snapshotRecords';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';

const organisationId = booksOrganisationField;
const snapshotId = { type: 'string', format: 'uuid', description: 'The snapshot, by its id as list_cashflow_snapshots gives it' };

export const booksCashflowSnapshotActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_cashflow_snapshots',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list the snapshots of an organisation's thirteen-week cashflow forecast, one kept each week as it stood, and set each finished week's forecast against what the bank shows, with a score out of 100",
		guidance: 'Give the average score first, then the weeks that scored worst and why: what was forecast and what the bank shows.',
		inputSchema: objectSchema({ organisationId }, ['organisationId']),
		run: async (caller, _input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const { snapshots, weeks } = await readForecastAgainstActual(caller.supabase, organisation.id, ukClockAt(new Date()).date);
				return describeForecastAgainstActual(organisation.name, weeks, snapshots);
			})
	}),
	moduleAction('books', {
		name: 'read_cashflow_snapshot',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'read one snapshot of the thirteen-week cashflow forecast: the weeks exactly as they stood when it was taken',
		guidance: 'A snapshot is never rewritten; read_cashflow_weeks gives the forecast as it stands now.',
		inputSchema: objectSchema({ organisationId, snapshotId }, ['organisationId', 'snapshotId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => describeCashflowSnapshot(await findCashflowSnapshot(caller.supabase, organisation.id, input.snapshotId)))
	})
];
