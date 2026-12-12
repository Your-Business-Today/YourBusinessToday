import { objectSchema, textField } from '../actionTypes';
import { staffOrganisationField } from './staffSchemas';
import { payFigureLabels, payFigureNames, payLimits as limits, payReportTypes } from '$lib/data/staff/pay/payRules';

const amountField = (description: string) => ({ type: 'number', description });

const lineProperties = Object.fromEntries([
	['staffMemberId', textField('The person on the register, as list_staff gives their id')],
	...payFigureNames.map((name) => [name, amountField(`${payFigureLabels[name]} in pounds and pence, such as 2329.06`)])
]);

export const payPeriodField = textField('The pay period, as list_pay_periods gives its id');

export const payPeriodProperties = {
	firstDay: textField('The first day the period pays for, as 2026-12-01'),
	lastDay: textField('The last day the period pays for, as 2026-12-31'),
	payDay: textField('The day the pay reaches people, as 2026-12-24')
};

export const payFilingProperties = {
	lines: {
		type: 'array',
		maxItems: limits.mostLinesInAFiling,
		description:
			'Every person paid in the period, once each, with every figure; net must be gross less PAYE, NI, pension, student loan and other deductions',
		items: { type: 'object', properties: lineProperties, required: ['staffMemberId', ...payFigureNames] }
	},
	note: textField(`Why the figures are filed again, for a correction; at most ${limits.note} characters`)
};

export const payVersionField = textField('The filing, as read_pay_period gives its versionId');

export const payReportProperties = {
	filename: textField(`The payroll report's file name, at most ${limits.filename} characters`),
	mimeType: textField(`One of ${payReportTypes.join(', ')}`),
	byteCount: amountField(`The file's size in bytes, at most ${limits.largestReportBytes}`)
};

export const payReportField = textField('The payroll report, as grant_pay_report_upload or read_pay_period gives its id');

export const organisationId = staffOrganisationField;

export const onePayPeriod = objectSchema({ organisationId, payPeriodId: payPeriodField }, ['organisationId', 'payPeriodId']);

export const onePayReport = objectSchema({ organisationId, payPeriodId: payPeriodField, reportId: payReportField }, [
	'organisationId',
	'payPeriodId',
	'reportId'
]);
