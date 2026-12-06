import { documentInputItemsOf, taskItemsOf } from '$lib/data/teamWorkItems';
import { getAssigneeIdsByTask } from '$lib/server/projects/getAssigneeIdsByTask';
import { getBuildWorkWithQuestions } from './getBuildWorkWithQuestions';
import { getDocumentInputAsked, type DocumentPlace } from './getDocumentInputAsked';
import { getNextActionsByTask } from '$lib/server/projects/getNextActionsByTask';
import { getOpenTeamWork } from './getOpenTeamWork';
import { getPeopleByPlace } from './getPeopleByPlace';
import { getReachableProjectsOf } from './getReachableProjectsOf';
import { isInternalWork } from '$lib/data/boardSide';
import { nextActionReasons, type NextAction } from '$lib/data/nextAction';
import { teamWorkGroups, type TeamWorkGroup } from '$lib/data/organisationTeamWork';
import type { ProjectPerson } from '$lib/server/members/projectPersonRecord';
import type { ProjectTask } from '$lib/server/projects/taskRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Everything open on an organisation's Tasks page, with who has each and whose move each is, and the people each product names. */
export type TeamWork = { groups: TeamWorkGroup[]; peopleByProduct: Record<string, ProjectPerson[]> };

/**
 * What waits on the team across the organisation's products the viewer can open: the open administration, sales and marketing
 * jobs, the development and infrastructure tasks with a question waiting on someone, and the input asked on any document kept
 * on the organisation or those products.
 */
export async function loadTeamWork(supabase: SupabaseClient, viewerId: string, organisation: DocumentPlace): Promise<TeamWork> {
	const products = await getReachableProjectsOf(supabase, viewerId, organisation.id);
	const productIds = products.map((product) => product.id);
	const [jobs, buildWorkWithQuestions, inputAsked] = await Promise.all([
		getOpenTeamWork(supabase, productIds),
		getBuildWorkWithQuestions(supabase, productIds),
		getDocumentInputAsked(supabase, organisation, products)
	]);
	const tasks = [...jobs, ...buildWorkWithQuestions];
	const assigneeIdsByTask = await getAssigneeIdsByTask(supabase, tasks.map((task) => task.id));
	const nextActions = await getNextActionsByTask(supabase, tasks, assigneeIdsByTask);
	const tasksWaitingOnPeople = tasks.filter((task) => isWaitingOnPeople(task, nextActions.get(task.id)));
	const nextActionIdsByTask = new Map([...nextActions].map(([taskId, nextAction]) => [taskId, nextAction.accountIds]));
	const taskItems = taskItemsOf(tasksWaitingOnPeople, products, { assigneeIdsByTask, nextActionIdsByTask });
	const items = [...taskItems, ...documentInputItemsOf(inputAsked, products)];
	const peopleByProduct = await getPeopleByPlace(supabase, items, productIds);
	return { groups: teamWorkGroups(items), peopleByProduct };
}

/** A team job always waits on a person; build work only while a question on it waits on someone. */
function isWaitingOnPeople(task: ProjectTask, nextAction: NextAction | undefined): boolean {
	if (isInternalWork(task.department)) return true;
	return nextAction?.reason === nextActionReasons.ask;
}
