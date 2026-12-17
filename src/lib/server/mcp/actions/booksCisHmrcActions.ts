import { cisSubmissionWordsOf } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import { checkCisReturnWithHmrc } from '$lib/server/books/cis/transactionEngine/checkCisReturnWithHmrc';
import { sendCisReturnToHmrc } from '$lib/server/books/cis/transactionEngine/sendCisReturnToHmrc';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { taxMonthField } from './booksCisDeductionActions';

const declaration = (words: string) => ({ type: 'boolean', description: `True only when the person declares ${words}` });

const declarationFields = {
	isEmploymentStatusConsidered: declaration('that the employment status of each subcontractor was considered (any return with payments)'),
	isEveryoneVerified: declaration('that every subcontractor was verified with HMRC (any return with payments)'),
	isInformationCorrect: declaration('that the information on the return is correct and complete'),
	isInactiveForSixMonths: declaration('that no payments will be made to subcontractors in the next six months (a nil return only); leave out otherwise')
};

const sendGuidance =
	"Read the return to the person with read_cis_return and ask each declaration in HMRC's words before sending; never assume one. " +
	"Until live filing is set up the return goes to HMRC's test service, which files nothing. HMRC answers later: ask for it with check_cis_return_with_hmrc.";

export const booksCisHmrcActions: McpAction[] = [
	moduleAction('books', {
		name: 'send_cis_return_to_hmrc',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "send an organisation's CIS300 for a tax month that is over to HMRC through its Transaction Engine, with the person's declarations",
		guidance: sendGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, taxMonth: taxMonthField, ...declarationFields }, [
			'organisationId',
			'taxMonth',
			'isInformationCorrect'
		]),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const declarations = {
					isEmploymentStatusConsidered: input.isEmploymentStatusConsidered === true,
					isEveryoneVerified: input.isEveryoneVerified === true,
					isInformationCorrect: input.isInformationCorrect === true,
					isInactiveForSixMonths: input.isInactiveForSixMonths === true
				};
				const sending = { organisationId: organisation.id, taxMonth: input.taxMonth, accountId: caller.accountId, declarations };
				return cisSubmissionWordsOf(await sendCisReturnToHmrc(caller.supabase, sending));
			})
	}),
	moduleAction('books', {
		name: 'check_cis_return_with_hmrc',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "ask HMRC for its answer to an organisation's CIS300 sent for a tax month; an accepted return is marked filed and its month locked",
		guidance: 'HMRC usually answers within a minute; while it has not, say so and ask again later.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField, taxMonth: taxMonthField }, ['organisationId', 'taxMonth']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const check = { organisationId: organisation.id, taxMonth: input.taxMonth, accountId: caller.accountId };
				return cisSubmissionWordsOf(await checkCisReturnWithHmrc(caller.supabase, check));
			})
	})
];
