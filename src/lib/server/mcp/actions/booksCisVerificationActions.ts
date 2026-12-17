import { cisVerificationWordsOf } from '$lib/data/books/cis/govTalk/cisVerification';
import { subcontractorKinds } from '$lib/data/books/cis/govTalk/subcontractorIdentity';
import { findLatestCisVerification } from '$lib/server/books/cis/transactionEngine/cisVerifications';
import { checkSubcontractorVerificationWithHmrc } from '$lib/server/books/cis/transactionEngine/checkSubcontractorVerificationWithHmrc';
import { verifySubcontractorWithHmrc } from '$lib/server/books/cis/transactionEngine/verifySubcontractorWithHmrc';
import { findSupplier } from '$lib/server/books/suppliers/suppliers';
import { supplierIdField } from '$lib/server/books/suppliers/supplierActionFields';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';

const identityFields = {
	subcontractorKind: { type: 'string', enum: subcontractorKinds, description: 'The kind of business HMRC knows the subcontractor as' },
	uniqueTaxpayerReference: textField('The subcontractor’s Unique Taxpayer Reference: its 10 digits'),
	nationalInsuranceNumber: textField('Leave out, or a sole trader’s National Insurance number, such as AB123456C; sent to HMRC, never kept'),
	companyRegistrationNumber: textField('Leave out, or a company’s Companies House number; sent to HMRC, never kept'),
	partnershipName: textField('A partnership only: the partnership’s name'),
	partnershipUniqueTaxpayerReference: textField('A partnership only: the partnership’s own 10 digit UTR')
};

const verifyGuidance =
	"Take the references from what the person tells you or a document they show you; never guess one. The supplier's name on the register " +
	"is the name HMRC is given. Until live filing is set up the request goes to HMRC's test service, which verifies no one for real. HMRC " +
	'answers later: ask for it with check_subcontractor_verification_with_hmrc.';

const checkGuidance = 'HMRC usually answers within a minute; while it has not, say so and ask again later.';
const supplierInput = objectSchema({ organisationId: booksOrganisationField, supplierId: supplierIdField }, ['organisationId', 'supplierId']);

export const booksCisVerificationActions: McpAction[] = [
	moduleAction('books', {
		name: 'verify_subcontractor_with_hmrc',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "send a supplier on an organisation's register to HMRC through its Transaction Engine to verify as a CIS subcontractor",
		guidance: verifyGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, supplierId: supplierIdField, ...identityFields }, [
			'organisationId',
			'supplierId',
			'subcontractorKind',
			'uniqueTaxpayerReference'
		]),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.sending, async () => {
				const request = { organisationId: organisation.id, supplierId: input.supplierId, accountId: caller.accountId, fields: input };
				return cisVerificationWordsOf(await verifySubcontractorWithHmrc(caller.supabase, request));
			})
	}),
	moduleAction('books', {
		name: 'check_subcontractor_verification_with_hmrc',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "ask HMRC for its answer to a subcontractor sent to verify; the status HMRC gives is kept on the supplier register",
		guidance: checkGuidance,
		inputSchema: supplierInput,
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const check = { organisationId: organisation.id, supplierId: input.supplierId };
				return cisVerificationWordsOf(await checkSubcontractorVerificationWithHmrc(caller.supabase, check));
			})
	}),
	moduleAction('books', {
		name: 'read_subcontractor_verification',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read where a supplier's latest verification with HMRC stands, as its page shows it",
		guidance: "Report HMRC's words as they are; the status HMRC gave is on the supplier register, which read_supplier shows.",
		inputSchema: supplierInput,
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const supplier = await findSupplier(caller.supabase, organisation.id, input.supplierId);
				const verification = await findLatestCisVerification(caller.supabase, organisation.id, supplier.id);
				return `${supplier.name}: ${cisVerificationWordsOf(verification)}`;
			})
	})
];
