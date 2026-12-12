import { objectSchema, textField } from '../actionTypes';
import { staffOrganisationField } from './staffSchemas';
import { payPeriodField } from './paySchemas';
import { payslipFileTypes, payslipLimits as limits } from '$lib/data/staff/payslips/payslipRules';

export const organisationId = staffOrganisationField;

export const payslipPersonField = textField(
	'Whose payslips, as list_staff gives their id; leave it out for your own. Only the person themselves and a sitting director read a payslip'
);

export const payslipPeriodField = textField('The pay period, as list_payslips gives its id');

const payslipFileField = textField('The payslip file, as grant_payslip_upload gives its fileId');

export const payslipFileProperties = {
	filename: textField(`The payslip file's name, at most ${limits.filename} characters`),
	mimeType: textField(`One of ${payslipFileTypes.join(', ')}`),
	byteCount: { type: 'number', description: `The file's size in bytes, at most ${limits.largestFileBytes}` }
};

export const personsPayslips = objectSchema({ organisationId, staffMemberId: payslipPersonField }, ['organisationId']);

export const onePayslip = objectSchema({ organisationId, staffMemberId: payslipPersonField, payPeriodId: payslipPeriodField }, [
	'organisationId',
	'payPeriodId'
]);

export const payslipFileGrant = objectSchema(
	{ organisationId, staffMemberId: payslipPersonField, payPeriodId: payslipPeriodField, ...payslipFileProperties },
	['organisationId', 'staffMemberId', 'payPeriodId', 'filename', 'mimeType', 'byteCount']
);

export const payslipFileArrival = objectSchema(
	{ organisationId, staffMemberId: payslipPersonField, payPeriodId: payslipPeriodField, fileId: payslipFileField },
	['organisationId', 'staffMemberId', 'payPeriodId', 'fileId']
);

export const periodToTell = objectSchema({ organisationId, payPeriodId: payPeriodField }, ['organisationId', 'payPeriodId']);
