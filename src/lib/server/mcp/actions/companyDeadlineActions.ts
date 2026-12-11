import { ukClockAt } from '$lib/data/ukClock';
import { readAgainDone } from '$lib/components/deadlines/companyDeadlinesWords';
import { readDeadlinesOfOrganisation, viewOf } from '$lib/server/companyDeadlines/readDeadlinesOfOrganisation';
import { refreshCompanyDates } from '$lib/server/companyDeadlines/refreshCompanyDates';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField } from '../actionTypes';
import { describeCompanyDeadlines } from './describeCompanyDeadlines';
import type { McpAction } from '../actionTypes';

const deadlinesOrganisationField = textField(
	'The organisation whose deadlines these are, as list_organisations gives it; Deadlines must be switched on for it'
);

const inputSchema = objectSchema({ organisationId: deadlinesOrganisationField }, ['organisationId']);

function today(): string {
	return ukClockAt(new Date()).date;
}

export const companyDeadlineActions: McpAction[] = [
	moduleAction('deadlines', {
		name: 'read_company_deadlines',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: false,
		summary:
			"read an organisation's filing and payment deadlines: its next accounts and confirmation statement from Companies House, and its Corporation Tax payment and return worked from its year end",
		inputSchema,
		run: async (caller, _input, organisation) => {
			const view = await readDeadlinesOfOrganisation(caller.supabase, organisation, today());
			return describeCompanyDeadlines(organisation.name, view);
		}
	}),
	moduleAction('deadlines', {
		name: 'read_company_deadlines_again',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "read an organisation's dates from Companies House again now, rather than wait for the morning run, and answer its deadlines",
		inputSchema,
		run: async (caller, _input, organisation) => {
			const refreshed = await refreshCompanyDates(caller.supabase, organisation);
			if (typeof refreshed === 'string') return refreshed;
			return `${readAgainDone}\n${describeCompanyDeadlines(organisation.name, viewOf(refreshed, today(), ''))}`;
		}
	})
];
