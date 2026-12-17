import { ukClockAt } from '$lib/data/ukClock';
import { vatDeclarationWording } from '$lib/data/books/hmrc/vatSubmission';
import { readVatBalancesFromHmrc } from '$lib/server/books/hmrc/readVatBalancesFromHmrc';
import { sendVatReturnToHmrc } from '$lib/server/books/hmrc/sendVatReturnToHmrc';
import { findVatBalances } from '$lib/server/books/hmrc/vatBalances';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField, periodEndField, periodStartField } from './booksFields';
import { describeVatBalances } from './describeVatBalances';
import { describeVatReturn } from './describeVatReturn';
import { fraudPreventionFactsOf, hmrcConnectionFields, hmrcConnectionRequired, hmrcGuidance } from './hmrcConnectionInput';

const todayOnUkClock = (): string => ukClockAt(new Date()).date;
const organisationOnly = objectSchema({ organisationId: booksOrganisationField }, ['organisationId']);
const declarationField = { type: 'boolean', description: `True only when the person has agreed HMRC's declaration: "${vatDeclarationWording}"` };

export const booksHmrcVatFilingActions: McpAction[] = [
	moduleAction('books', {
		name: 'send_vat_return_to_hmrc',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "send an organisation's VAT return for a period HMRC expects to HMRC, then mark it filed and keep HMRC's receipt",
		guidance: `${hmrcGuidance} Sending cannot be undone: HMRC is never sent a period twice, and the period is locked in the books.`,
		inputSchema: objectSchema(
			{ organisationId: booksOrganisationField, periodStart: periodStartField, periodEnd: periodEndField, isDeclarationAgreed: declarationField, ...hmrcConnectionFields },
			['organisationId', 'periodStart', 'periodEnd', 'isDeclarationAgreed', ...hmrcConnectionRequired]
		),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const facts = fraudPreventionFactsOf(input, caller.accountId);
				const period = { start: input.periodStart, end: input.periodEnd };
				const sender = { accountId: caller.accountId, isDeclarationAgreed: input.isDeclarationAgreed === true };
				const reading = await sendVatReturnToHmrc(caller.supabase, organisation.id, period, facts, sender, todayOnUkClock());
				return `HMRC accepted the return.\n${describeVatReturn(organisation.name, reading)}`;
			})
	}),
	moduleAction('books', {
		name: 'list_vat_balances',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'list what HMRC says an organisation owes for VAT and has paid over the last year, as HMRC last gave it to the books',
		guidance: hmrcGuidance,
		inputSchema: organisationOnly,
		run: async (caller, _input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () =>
				describeVatBalances(organisation.name, await findVatBalances(caller.supabase, organisation.id))
			)
	}),
	moduleAction('books', {
		name: 'read_vat_balances_from_hmrc',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "read what HMRC says an organisation owes for VAT and has paid over the last year, and keep it in its books",
		guidance: hmrcGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, ...hmrcConnectionFields }, ['organisationId', ...hmrcConnectionRequired]),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const facts = fraudPreventionFactsOf(input, caller.accountId);
				const balances = await readVatBalancesFromHmrc(caller.supabase, organisation.id, facts, todayOnUkClock());
				return describeVatBalances(organisation.name, balances);
			})
	})
];
