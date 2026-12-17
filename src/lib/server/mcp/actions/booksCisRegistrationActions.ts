import { readCisRegistration } from '$lib/data/books/cis/cisRegistrationInput';
import type { CisRegistration } from '$lib/data/books/cis/cisRegistration';
import { cisDeductionStatuses } from '$lib/data/books/cis/cisRegistrationRules';
import { describeCisRegistration } from '$lib/data/books/cis/describeCisRegistration';
import { ukToday } from '$lib/data/ukClock';
import { keepCisRegistration } from '$lib/server/books/cis/cisRegistrations';
import { findSupplier } from '$lib/server/books/suppliers/suppliers';
import { supplierIdField } from '$lib/server/books/suppliers/supplierActionFields';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksCisVerificationActions } from './booksCisVerificationActions';
import { booksOrganisationField } from './booksFields';

const registrationFields = {
	uniqueTaxpayerReference: textField('The subcontractor’s Unique Taxpayer Reference: its 10 digits, as HMRC or the subcontractor gave it'),
	verificationNumber: textField('Leave out, or the verification number HMRC gave when the subcontractor was verified, such as V1234567890'),
	deductionStatus: { type: 'string', enum: cisDeductionStatuses, description: 'The status HMRC gave: gross (0%), net (20%) or unmatched (30%)' },
	verifiedOn: textField('The day HMRC verified the subcontractor, written as 2026-11-30')
};

const keepWhatHmrcGave =
	'Keep the CIS standing exactly as HMRC gave it on verification, from what the person tells you or the verification they show you; ' +
	'never guess a status. It replaces any kept before, so give every value. To ask HMRC itself, use verify_subcontractor_with_hmrc instead.';

export const booksCisRegistrationActions: McpAction[] = [
	moduleAction('books', {
		name: 'keep_cis_subcontractor',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "keep a subcontractor's CIS standing on an organisation's supplier register: its UTR, verification number, deduction status and the day it was verified",
		guidance: keepWhatHmrcGave,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, supplierId: supplierIdField, ...registrationFields }, [
			'organisationId',
			'supplierId',
			'uniqueTaxpayerReference',
			'deductionStatus',
			'verifiedOn'
		]),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const supplier = await findSupplier(caller.supabase, organisation.id, input.supplierId);
				const registration = readCisRegistration(input, ukToday());
				refuseWhen(typeof registration === 'string' ? registration : null);
				await keepCisRegistration(caller.supabase, organisation.id, supplier.id, registration as CisRegistration);
				return `Kept ${supplier.name}'s ${describeCisRegistration(registration as CisRegistration)}.`;
			})
	}),
	...booksCisVerificationActions
];
