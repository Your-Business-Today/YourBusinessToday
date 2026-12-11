import { ukClockAt } from '$lib/data/ukClock';
import { deadlinesToWarnOf } from '$lib/data/companyDeadlines/deadlineMarks';
import { addTodo } from '$lib/server/todos/saveTodo';
import { getMembershipsOfOrganisations } from '$lib/server/organisations/getMembershipsOfOrganisations';
import { findDeadlinesOrganisations } from './deadlinesOrganisations';
import { findDeadlineMarks, keepDeadlineWarned } from './keptDeadlineMarks';
import { readDeadlinesOfOrganisation } from './readDeadlinesOfOrganisation';
import { deadlineWarningTodo } from './deadlineWarningTodo';
import type { DatedOrganisation } from './refreshCompanyDates';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { SupabaseClient } from '@supabase/supabase-js';

type Tally = { warned: number; unowned: string[] };

/** Puts a to-do on each manager of the organisation for every deadline due within 14 days that is not done, once. */
export async function warnOfDueDeadlines(supabase: SupabaseClient): Promise<WatchOutcome> {
	const today = ukClockAt(new Date()).date;
	const tally: Tally = { warned: 0, unowned: [] };
	for (const organisation of await findDeadlinesOrganisations(supabase)) await warnOrganisation(supabase, organisation, today, tally);
	const { warned, unowned: unownedNames } = tally;
	const unowned = unownedNames.length === 0 ? '' : ` Nobody to warn at ${unownedNames.join(', ')}: the organisation has no people.`;
	return { rowsWritten: warned, resumeMarker: new Date().toISOString(), note: `Warned of ${warned} deadlines.${unowned}`, isFinished: true };
}

async function warnOrganisation(supabase: SupabaseClient, organisation: DatedOrganisation, today: string, tally: Tally): Promise<void> {
	const [view, marks, owners] = await Promise.all([
		readDeadlinesOfOrganisation(supabase, organisation, today),
		findDeadlineMarks(supabase, organisation.id),
		findDeadlineOwners(supabase, organisation.id)
	]);
	const toWarn = deadlinesToWarnOf(view.deadlines, marks, today);
	if (toWarn.length === 0) return;
	if (owners.length === 0) {
		tally.unowned.push(organisation.name);
		return;
	}
	for (const deadline of toWarn) {
		const todo = deadlineWarningTodo(organisation, deadline);
		for (const owner of owners) await addTodo(supabase, { ownerAccountId: owner, projectId: null, taskId: null, organisationId: organisation.id }, todo, owner);
		await keepDeadlineWarned(supabase, organisation.id, { deadlineKey: deadline.key, dueOn: deadline.dueOn }, today);
		tally.warned += 1;
	}
}

/** Whoever manages the organisation, or everyone on it where nobody is named its manager. */
async function findDeadlineOwners(supabase: SupabaseClient, organisationId: string): Promise<string[]> {
	const memberships = await getMembershipsOfOrganisations(supabase, [organisationId]);
	const managers = memberships.filter((membership) => membership.isManager);
	const owners = managers.length === 0 ? memberships : managers;
	return owners.map((membership) => membership.accountId);
}
