import { readCisContractor, type CisContractor } from '$lib/data/books/cis/cisContractor';
import { describeCisReturn } from '$lib/data/books/cis/describeCisReturn';
import { describeCisContractor, describeCisReturnMonths } from '$lib/data/books/cis/describeCisReturnMonths';
import { keepCisContractor, findCisContractor } from '$lib/server/books/cis/cisContractors';
import { markCisReturnFiled, readCisReturn, readReturnMonthsToToday } from '$lib/server/books/cis/cisReturns';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { cisSubmissionWordsOf } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import { findCisReturnSubmissions } from '$lib/server/books/cis/transactionEngine/cisReturnSubmissions';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { taxMonthField } from './booksCisDeductionActions';
import { booksCisHmrcActions } from './booksCisHmrcActions';

const contractorFields = {
	employerReference: textField('Leave out, or the employer’s PAYE reference as HMRC gave it, such as 123/AB45678'),
	accountsOfficeReference: textField('Leave out, or the Accounts Office reference as HMRC gave it, such as 123PA00012345'),
	uniqueTaxpayerReference: textField('Leave out, or the contractor’s own 10 digit Unique Taxpayer Reference')
};

const markOnlyOnTheirWord =
	'Mark a return filed only when the person says it has been filed with HMRC, by them or their accountant; this does not file it ' +
	'(send_cis_return_to_hmrc does). ' +
	'Once marked, the month is locked: no bill with CIS taken can be paid into it.';

export const booksCisReturnActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_cis_returns',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list an organisation's CIS300 returns for the last twelve tax months: who was paid, the CIS deducted and whether each is marked filed",
		guidance: 'Give the person the months as the answer lists them; read_cis_return reads one in full.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) => {
			const [contractor, months] = await Promise.all([findCisContractor(caller.supabase, organisation.id), readReturnMonthsToToday(caller.supabase, organisation.id)]);
			return describeCisReturnMonths(organisation.name, contractor, months);
		}
	}),
	moduleAction('books', {
		name: 'read_cis_return',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read an organisation's CIS300 return for a tax month: each subcontractor paid with its gross, materials and deduction, what is due to HMRC and by when",
		guidance: 'Give the person the return as the answer says; a month with nobody paid is a nil return, which is still filed.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField, taxMonth: taxMonthField }, ['organisationId', 'taxMonth']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const cisReturn = await readCisReturn(caller.supabase, organisation.id, input.taxMonth);
				const submissions = await findCisReturnSubmissions(caller.supabase, organisation.id);
				return `${describeCisReturn(organisation.name, cisReturn)}\n${cisSubmissionWordsOf(submissions.get(cisReturn.taxMonth) ?? null)}`;
			})
	}),
	moduleAction('books', {
		name: 'mark_cis_return_filed',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "mark an organisation's CIS300 return for a tax month as filed with HMRC, keeping its totals and locking the month",
		guidance: markOnlyOnTheirWord,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, taxMonth: taxMonthField }, ['organisationId', 'taxMonth']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const marked = { organisationId: organisation.id, taxMonth: input.taxMonth, accountId: caller.accountId };
				return describeCisReturn(organisation.name, await markCisReturnFiled(caller.supabase, marked));
			})
	}),
	moduleAction('books', {
		name: 'keep_cis_contractor',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "keep an organisation's own CIS references, which its returns and statements carry: employer's reference, Accounts Office reference and UTR",
		guidance: 'Keep the references as HMRC gave them, from what the person says; they replace any kept before, so give every one the person wants kept.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField, ...contractorFields }, ['organisationId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const contractor = readCisContractor(input);
				refuseWhen(typeof contractor === 'string' ? contractor : null);
				await keepCisContractor(caller.supabase, organisation.id, contractor as CisContractor);
				return `Kept ${organisation.name}'s CIS references. ${describeCisContractor(contractor as CisContractor)}`;
			})
	}),
	...booksCisHmrcActions
];
