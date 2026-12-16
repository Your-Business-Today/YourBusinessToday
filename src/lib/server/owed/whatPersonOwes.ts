import { bugsFirst } from '$lib/data/bugsFirst';
import { getAssignedTasks } from '$lib/server/projects/getAssignedTasks';
import { getQuestionsWaitingOn } from '$lib/server/conversations/getQuestionsWaitingOn';
import { getTasksNamingPerson } from '$lib/server/projects/getTasksNamingPerson';
import { getTasksToFollowUp } from '$lib/server/projects/getTasksToFollowUp';
import { getTasksAtTheirMove } from './tasksAtTheirMove';
import { getTodosOwnedBy } from '$lib/server/todos/getTodos';
import { isTodoOpen } from '$lib/data/todo';
import { isAskOnScopeProjects, isOnScopeProjects, isTodoInScope, type CompanyScope } from './companyScope';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { OwingPerson } from './owingPerson';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Todo } from '$lib/server/todos/todoRecord';
import type { WaitingQuestion } from '$lib/server/conversations/waitingQuestion';

/**
 * Everything one person owes on a set of projects, bugs first in each part: the asks waiting on
 * them (on a project on hold too, since an ask there is still theirs to answer), the open tasks assigned to them whose next move is theirs, the tasks that came back to
 * them (an answered ask of theirs, a job they raised that nobody took), the open tasks whose
 * title names them, and their open to-dos, each to-do following its project's organisation. Whose move a task is follows the next-action rule. The YBT summary, the list of what waits on someone and who to chase all read this one
 * answer, so they never disagree about what a person owes.
 */
export type WhatPersonOwes = {
	person: OwingPerson;
	questions: WaitingQuestion[];
	assigned: GlobalTask[];
	followUps: GlobalTask[];
	named: GlobalTask[];
	todos: Todo[];
};

export async function getWhatPersonOwes(
	supabase: SupabaseClient,
	person: OwingPerson,
	scope: CompanyScope
): Promise<WhatPersonOwes> {
	const isOnTheseProjects = (record: { projectId: string | null }) => isOnScopeProjects(record, scope);
	const { projectIds } = scope;
	const { accountIds } = person;
	const [everyQuestion, everyAssigned, everyToFollowUp, everyNamed, everyTodo] = await Promise.all([
		readAcrossLogins(accountIds, (accountId) => getQuestionsWaitingOn(supabase, accountId)),
		readAcrossLogins(accountIds, (accountId) => getAssignedTasks(supabase, accountId)),
		readAcrossLogins(accountIds, (accountId) => getTasksToFollowUp(supabase, accountId, projectIds)),
		getTasksNamedFor(supabase, projectIds, person),
		readAcrossLogins(accountIds, (accountId) => getTodosOwnedBy(supabase, accountId))
	]);
	const questions = everyQuestion.filter((question) => isAskOnScopeProjects(question, scope));
	const everyAssignedHere = everyAssigned.filter(isOnTheseProjects);
	const { assigned, followUps } = await getTasksAtTheirMove(supabase, person, everyAssignedHere, everyToFollowUp);
	const listedIds = new Set([...everyAssignedHere, ...followUps].map((task) => task.id));
	const named = everyNamed.filter((task) => !listedIds.has(task.id));
	return {
		person,
		questions: bugsFirst(questions, (question) => question.subjectTitle),
		assigned: bugsFirst(assigned, taskTitle),
		followUps: bugsFirst(followUps, taskTitle),
		named: bugsFirst(named, taskTitle),
		todos: everyTodo.filter((todo) => isTodoOpen(todo.status) && isTodoInScope(todo, scope))
	};
}

/** What one read finds for each of a person's logins, each record once however many logins find it. */
async function readAcrossLogins<Found extends { id: string }>(
	accountIds: string[],
	read: (accountId: string) => Promise<Found[]>
): Promise<Found[]> {
	const foundPerLogin = await Promise.all(accountIds.map(read));
	const byId = new Map(foundPerLogin.flat().map((found) => [found.id, found]));
	return [...byId.values()];
}

async function getTasksNamedFor(
	supabase: SupabaseClient,
	projectIds: string[],
	person: OwingPerson
): Promise<GlobalTask[]> {
	if (person.titleName === null) return [];
	return getTasksNamingPerson(supabase, projectIds, person.titleName);
}

function taskTitle(task: GlobalTask): string {
	return task.title;
}
