import { ukClockAt } from '$lib/data/ukClock';
import { describeFinalisedPeriod, describeFinalisedPeriods } from '$lib/data/books/finalising/describeFinalised';
import { finalisedPeriodWords } from '$lib/data/books/finalising/finalisedPeriod';
import { periodKinds } from '$lib/data/books/finalising/finalisingPeriod';
import { finalisedPeriodAddressOf } from '$lib/data/books/page/finalisedPeriodPaths';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { finalisePeriod } from '$lib/server/books/finalising/finalisePeriod';
import { readFinalisedPeriod, readFinalisedPeriods } from '$lib/server/books/finalising/finalisedPeriodRecords';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readText, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';

const finalisingGuidance =
	'Only a sitting director finalises, and only a period that has ended: a month, a quarter of the financial year or the financial year. ' +
	'Finalising closes the books through the period as close_books_to_month does, then keeps its trial balance, profit and loss and balance sheet ' +
	'as dated documents. Neither ever moves back, so ask the person first and say the period it finalises.';

export const booksFinalisingActions: McpAction[] = [
	moduleAction('books', {
		name: 'finalise_period',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "finalise a month, quarter or financial year of an organisation's books that has ended: close the books through it and keep its trial balance, profit and loss and balance sheet as they stand, never to change",
		guidance: finalisingGuidance,
		inputSchema: objectSchema(
			{
				organisationId: booksOrganisationField,
				periodKind: textField(`How long the period is, one of ${periodKinds.join(', ')}`),
				lastMonth: textField('The month the period ends with, one that has ended, written as 2026-09')
			},
			['organisationId', 'periodKind', 'lastMonth']
		),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const asked = { periodKind: input.periodKind, lastMonth: input.lastMonth };
				const finalised = await finalisePeriod(caller.supabase, organisation.id, asked, { accountId: caller.accountId }, ukClockAt(new Date()).date);
				return `${finalisedPeriodWords(finalised)}. Its statements are kept at ${finalisedPeriodAddressOf(organisation.id, finalised.id)}.`;
			})
	}),
	moduleAction('books', {
		name: 'list_finalised_periods',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list every period of an organisation's books that a director has finalised, the latest first, with who finalised it and when",
		guidance: 'read_finalised_period reads the statements one keeps.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) =>
			describeFinalisedPeriods(organisation.name, await readFinalisedPeriods(caller.supabase, organisation.id), (id) => finalisedPeriodAddressOf(organisation.id, id))
	}),
	moduleAction('books', {
		name: 'read_finalised_period',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'read the profit and loss, balance sheet and trial balance a finalised period keeps, as they stood when it was finalised',
		guidance: 'Give the person the figures as kept, never rounded; they do not move when later entries are posted.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField, periodId: textField('The finalised period, by its id as list_finalised_periods gives it') }, ['organisationId', 'periodId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const periodId = readText(input, 'periodId');
				const period = await readFinalisedPeriod(caller.supabase, organisation.id, periodId);
				if (period === null) throw new BooksRefusal(`${organisation.name} has no finalised period ${periodId}.`);
				return describeFinalisedPeriod(organisation.name, period, finalisedPeriodAddressOf(organisation.id, periodId));
			})
	})
];
