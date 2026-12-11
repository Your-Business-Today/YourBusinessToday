import { payePaymentChoices, vatPeriodChoices } from '$lib/data/companyDeadlines/taxRegistrations';
import { deadlineMarkLimits } from '$lib/data/companyDeadlines/deadlineMarks';
import { textField } from '../actionTypes';

export const deadlinesOrganisationField = textField(
	'The organisation whose deadlines these are, as list_organisations gives it; Deadlines must be switched on for it'
);

export const markedDeadlineFields = {
	deadlineKey: textField(`The deadline's key as read_company_deadlines gives it, at most ${deadlineMarkLimits.longestKey} characters`),
	dueOn: textField('The day the deadline falls due, as YYYY-MM-DD, as read_company_deadlines gives it')
};

export const taxRegistrationFields = {
	vatPeriods: {
		type: 'string',
		enum: [...vatPeriodChoices],
		description: 'none, monthly, or the quarters: quarters_ending_march (Mar, Jun, Sep, Dec), quarters_ending_april (Apr, Jul, Oct, Jan), quarters_ending_may (May, Aug, Nov, Feb)'
	},
	payePayments: { type: 'string', enum: [...payePaymentChoices], description: 'none when there is no payroll, else how HMRC is paid: monthly or quarterly' },
	isCisContractor: { type: 'boolean', description: 'Whether the company pays subcontractors under the Construction Industry Scheme and files the CIS monthly return' }
};
