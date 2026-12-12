import { ukClockAt } from '$lib/data/ukClock';
import { deadlinesToWarnOf } from '$lib/data/companyDeadlines/deadlineMarks';
import { addTodo } from '$lib/server/todos/saveTodo';
import { getMembershipsOfOrganisations } from '$lib/server/organisations/getMembershipsOfOrganisations';
import { findRenewalEntries } from '$lib/server/renewalsRegister/keptRenewalEntries';
import { renewalWarnings } from '$lib/server/renewalsRegister/renewalWarnings';
import { findDeadlinesOrganisations } from './deadlinesOrganisations';
import { findDeadlineMarks, keepDeadlineWarned } from './keptDeadlineMarks';
import { readDeadlinesOfOrganisation } from './readDeadlinesOfOrganisation';
import { deadlineWarningTodo } from './deadlineWarningTodo';
import type { DeadlineWarning } from './deadlineWarning';
import type { DatedOrganisation } from './refreshCompanyDates';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { SupabaseClient } from '@supabase/supabase-js';

type Tally = { warned: number; unowned: string[] };

/** Puts a to-do on each manager for every deadline due within 14 days, and on each register row's owner 30 days before it expires; once each. */
export async function warnOfDueDeadlines(supabase: SupabaseClient): Promise<WatchOutcome> {
	const today = ukClockAt(new Date()).date;
	const tally: Tally = { warned: 0, unowned: [] };
	for (const organisation of await findDeadlinesOrganisations(supabase)) await warnOrganisation(supabase, organisation, today, tally);
	const { warned, unowned: unownedNames } = tally;
	const unowned = unownedNames.length === 0 ? '' : ` Nobody to warn at ${unownedNames.join(', ')}: the organisation has no people.`;
	return { rowsWritten: warned, resumeMarker: new Date().toISOString(), note: `Warned of ${warned} deadlines and renewals.${unowned}`, isFinished: true };
}

async function warnOrganisation(supabase: SupabaseClient, organisation: DatedOrganisation, today: string, tally: Tally): Promise<void> {
	const [view, marks, managers, entries] = await Promise.all([
		readDeadlinesOfOrganisation(supabase, organisation, today),
		findDeadlineMarks(supabase, organisation.id),
		findDeadlineOwners(supabase, organisation.id),
		findRenewalEntries(supabase, organisation.id)
	]);
	const calendarWarnings = deadlinesToWarnOf(view.deadlines, marks, today).map((deadline) => ({
		mark: { deadlineKey: deadline.key, dueOn: deadline.dueOn },
		todo: deadlineWarningTodo(organisation, deadline),
		ownerAccountIds: managers
	}));
	const warnings = [...calendarWarnings, ...renewalWarnings({ organisation, entries, marks, managers, today })];
	if (warnings.length === 0) return;
	if (managers.length === 0) {
		tally.unowned.push(organisation.name);
		return;
	}
	for (const warning of warnings) await sendWarning(supabase, organisation.id, warning, today);
	tally.warned += warnings.length;
}

async function sendWarning(supabase: SupabaseClient, organisationId: string, warning: DeadlineWarning, today: string): Promise<void> {
	const place = (owner: string) => ({ ownerAccountId: owner, projectId: null, taskId: null, organisationId });
	for (const owner of warning.ownerAccountIds) await addTodo(supabase, place(owner), warning.todo, owner);
	await keepDeadlineWarned(supabase, organisationId, warning.mark, today);
}

/** Whoever manages the organisation, or everyone on it where nobody is named its manager. */
async function findDeadlineOwners(supabase: SupabaseClient, organisationId: string): Promise<string[]> {
	const memberships = await getMembershipsOfOrganisations(supabase, [organisationId]);
	const managers = memberships.filter((membership) => membership.isManager);
	const owners = managers.length === 0 ? memberships : managers;
	return owners.map((membership) => membership.accountId);
}
