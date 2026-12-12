import { objectSchema, textField } from '../actionTypes';
import { staffOrganisationField } from './staffSchemas';
import { payPeriodField } from './paySchemas';
import { payAccountInput, payAccountLabels, payAccountNames } from '$lib/data/staff/payBooks/payAccounts';

export const organisationId = staffOrganisationField;

const accountProperties = Object.fromEntries(
	payAccountNames.map((name) => [
		payAccountInput(name),
		textField(`${payAccountLabels[name]}: the ledger account's id, as read_pay_accounts lists it`)
	])
);

export const payAccountsChoice = objectSchema({ organisationId, ...accountProperties }, ['organisationId', ...payAccountNames.map(payAccountInput)]);

export const organisationOnly = objectSchema({ organisationId }, ['organisationId']);

export const periodToPost = objectSchema({ organisationId, payPeriodId: payPeriodField }, ['organisationId', 'payPeriodId']);
