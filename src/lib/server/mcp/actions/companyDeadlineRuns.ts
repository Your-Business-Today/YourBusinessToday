import { ukClockAt } from '$lib/data/ukClock';
import { markedDone, readAgainDone, registrationsSaved } from '$lib/components/deadlines/companyDeadlinesWords';
import { readDeadlinesOfOrganisation } from '$lib/server/companyDeadlines/readDeadlinesOfOrganisation';
import { refreshCompanyDates } from '$lib/server/companyDeadlines/refreshCompanyDates';
import { markDeadlineDone } from '$lib/server/companyDeadlines/markDeadlineDone';
import { saveTaxRegistrations } from '$lib/server/companyDeadlines/saveTaxRegistrations';
import { describeCompanyDeadlines } from './describeCompanyDeadlines';
import type { ModuleActionDefinition } from '../organisationModuleGate';

type ModuleRun = ModuleActionDefinition['run'];

function today(): string {
	return ukClockAt(new Date()).date;
}

export const readDeadlinesRun: ModuleRun = async (caller, _input, organisation) => {
	const view = await readDeadlinesOfOrganisation(caller.supabase, organisation, today());
	return describeCompanyDeadlines(organisation.name, view);
};

export const readDeadlinesAgainRun: ModuleRun = async (caller, _input, organisation) => {
	const refreshed = await refreshCompanyDates(caller.supabase, organisation);
	if (typeof refreshed === 'string') return refreshed;
	const view = await readDeadlinesOfOrganisation(caller.supabase, organisation, today());
	return `${readAgainDone}\n${describeCompanyDeadlines(organisation.name, view)}`;
};

export const setTaxRegistrationsRun: ModuleRun = async (caller, input, organisation) => {
	const keeper = { organisationId: organisation.id, accountId: caller.accountId };
	const saved = await saveTaxRegistrations(caller.supabase, keeper, input);
	if (typeof saved === 'string') return saved;
	const view = await readDeadlinesOfOrganisation(caller.supabase, organisation, today());
	return `${registrationsSaved}\n${describeCompanyDeadlines(organisation.name, view)}`;
};

export const markDeadlineDoneRun: ModuleRun = async (caller, input, organisation) => {
	const marker = { accountId: caller.accountId, today: today() };
	const marked = await markDeadlineDone(caller.supabase, organisation, marker, input);
	if (typeof marked === 'string') return marked;
	return `${markedDone} ${marked.title}, due ${marked.dueOn}, for ${organisation.name}.`;
};
