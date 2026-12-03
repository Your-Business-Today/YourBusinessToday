import { documentInputArea } from './teamWorkArea';
import type { Department } from './department';
import type { TaskStatus } from './taskStatus';
import type { TeamWorkItem } from './organisationTeamWork';

type TeamTask = { id: string; projectId: string; department: Department; title: string; status: TaskStatus; dueDate: string | null };

type Product = { id: string; name: string };

/** Who is on each task and whose move each task is, by the next-action rule. */
export type PeopleOnJobs = { assigneeIdsByTask: Map<string, string[]>; nextActionIdsByTask: Map<string, string[]> };

/** Input asked of one person on one document, with the product or organisation the document is kept on and where it opens. */
export type DocumentInputAsked = { id: string; documentTitle: string; askedOf: string; placeId: string; placeName: string; href: string };

const noPeopleOnJobs: PeopleOnJobs = { assigneeIdsByTask: new Map(), nextActionIdsByTask: new Map() };

/** The tasks as the Tasks page lists them, each naming its product, who is on it and whose move it is, and opening the task. */
export function taskItemsOf(tasks: TeamTask[], products: Product[], people: PeopleOnJobs = noPeopleOnJobs): TeamWorkItem[] {
	const productNames = new Map(products.map((product) => [product.id, product.name]));
	return tasks.map((task) => {
		const { id, title, department, status, dueDate, projectId } = task;
		const assigneeIds = people.assigneeIdsByTask.get(id) ?? [];
		const nextActionIds = people.nextActionIdsByTask.get(id) ?? assigneeIds;
		const productName = productNames.get(projectId) ?? '';
		const href = `/projects/${projectId}/tasks/${id}`;
		return { id, title, area: department, status, dueDate, productId: projectId, productName, assigneeIds, nextActionIds, href };
	});
}

/** The input asked on documents as the Tasks page lists it: the person asked has it and makes the next move, and it opens the document. */
export function documentInputItemsOf(inputAsked: DocumentInputAsked[]): TeamWorkItem[] {
	return inputAsked.map((asked) => {
		const { id, documentTitle, askedOf, placeId, placeName, href } = asked;
		const title = `Input asked on ${documentTitle}`;
		return { id, title, area: documentInputArea, status: null, dueDate: null, productId: placeId, productName: placeName, assigneeIds: [askedOf], nextActionIds: [askedOf], href };
	});
}
