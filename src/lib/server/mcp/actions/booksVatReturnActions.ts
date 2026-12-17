import { ukClockAt } from '$lib/data/ukClock';
import { readVatReturn } from '$lib/server/books/vatReturn/vatReturnReading';
import { findFiledVatReturns } from '$lib/server/books/vatReturn/filedVatReturns';
import { findVatReceipts } from '$lib/server/books/hmrc/vatSubmissions';
import { markVatReturnFiled } from '$lib/server/books/vatReturn/markVatReturnFiled';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField, periodEndField, periodStartField } from './booksFields';
import { describeFiledVatReturns, describeVatReturn } from './describeVatReturn';
import type { McpAction } from '../actionTypes';
import { booksHmrcVatActions } from './booksHmrcVatActions';
import { booksHmrcVatFilingActions } from './booksHmrcVatFilingActions';

const todayOnUkClock = (): string => ukClockAt(new Date()).date;

const vatReturnGuidance =
	'The boxes are worked from the ledger under the standard scheme: box 1 is the VAT owed on sales and under the construction reverse charge, ' +
	'box 4 the VAT reclaimed on bills and expenses, boxes 6 and 7 sales and purchases before VAT in whole pounds. Give the figures as read; ' +
	'never round or estimate one. A return is sent to HMRC with send_vat_return_to_hmrc, pressed on the VAT page.';

const periodSchema = objectSchema({ organisationId: booksOrganisationField, periodStart: periodStartField, periodEnd: periodEndField }, [
	'organisationId',
	'periodStart',
	'periodEnd'
]);

export const booksVatReturnActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_vat_return',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read the nine boxes of an organisation's VAT return for a period, worked from its books, and whether it is marked filed",
		guidance: vatReturnGuidance,
		inputSchema: periodSchema,
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const reading = await readVatReturn(caller.supabase, organisation.id, input.periodStart, input.periodEnd);
				return describeVatReturn(organisation.name, reading);
			})
	}),
	moduleAction('books', {
		name: 'list_vat_returns',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list the VAT returns an organisation has marked filed, latest period first, with what each paid or reclaimed",
		guidance: vatReturnGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const filedReturns = await findFiledVatReturns(caller.supabase, organisation.id);
				const receipts = await findVatReceipts(caller.supabase, organisation.id);
				return describeFiledVatReturns(organisation.name, filedReturns, receipts);
			})
	}),
	moduleAction('books', {
		name: 'mark_vat_return_filed',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "mark an organisation's VAT return for a period that has ended as filed, keeping its nine boxes and locking the period",
		guidance:
			`${vatReturnGuidance} Marking filed cannot be undone: from then on nothing dated in the period can be posted, changed or deleted, ` +
			'so read the return to the person and ask them before marking it, and mark it only once they have filed it with HMRC.',
		inputSchema: periodSchema,
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const period = { start: input.periodStart, end: input.periodEnd };
				const reading = await markVatReturnFiled(caller.supabase, organisation.id, period, { accountId: caller.accountId }, todayOnUkClock());
				return describeVatReturn(organisation.name, reading);
			})
	}),
	...booksHmrcVatActions,
	...booksHmrcVatFilingActions
];
