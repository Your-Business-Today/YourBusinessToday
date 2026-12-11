import { moduleAction } from '../organisationModuleGate';
import { objectSchema } from '../actionTypes';
import { deadlinesOrganisationField, markedDeadlineFields, taxRegistrationFields } from './companyDeadlineSchemas';
import { markDeadlineDoneRun, readDeadlinesAgainRun, readDeadlinesRun, setTaxRegistrationsRun } from './companyDeadlineRuns';
import type { McpAction } from '../actionTypes';

const organisationOnly = objectSchema({ organisationId: deadlinesOrganisationField }, ['organisationId']);
const markedInput = objectSchema({ organisationId: deadlinesOrganisationField, ...markedDeadlineFields }, ['organisationId', 'deadlineKey', 'dueOn']);
const registrationsInput = objectSchema({ organisationId: deadlinesOrganisationField, ...taxRegistrationFields }, ['organisationId', 'vatPeriods', 'payePayments', 'isCisContractor']);

export const companyDeadlineActions: McpAction[] = [
	moduleAction('deadlines', {
		name: 'read_company_deadlines',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: false,
		summary:
			"read an organisation's filing and payment deadlines: accounts and confirmation statement from Companies House, Corporation Tax from its year end, and VAT, PAYE and CIS from what it is registered for",
		inputSchema: organisationOnly,
		run: readDeadlinesRun
	}),
	moduleAction('deadlines', {
		name: 'read_company_deadlines_again',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "read an organisation's dates from Companies House again now, rather than wait for the morning run, and answer its deadlines",
		inputSchema: organisationOnly,
		run: readDeadlinesAgainRun
	}),
	moduleAction('deadlines', {
		name: 'set_company_tax_registrations',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "set how an organisation's VAT periods run, how it pays PAYE and whether it is a CIS contractor, so its VAT, PAYE and CIS deadlines show",
		guidance: 'Ask the person rather than guess: read_company_deadlines says what is set now. YBT shows the deadlines; it files and pays nothing.',
		inputSchema: registrationsInput,
		run: setTaxRegistrationsRun
	}),
	moduleAction('deadlines', {
		name: 'mark_company_deadline_done',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "mark one of an organisation's deadlines done once it is filed or paid, so it stops warning; its key and day come from read_company_deadlines",
		guidance: 'Mark a deadline done only when the person says it has been filed or paid. YBT files and pays nothing.',
		inputSchema: markedInput,
		run: markDeadlineDoneRun
	})
];
