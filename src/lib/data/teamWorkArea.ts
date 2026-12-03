import { departmentLabels, departments, type Department } from './department';

/** The Tasks page's own area for the input asked on documents, which belong to no department. */
export const documentInputArea = 'documents';

/** Where an item on the Tasks page sits: a department's jobs and questions, or the input asked on documents. */
export type TeamWorkArea = Department | typeof documentInputArea;

/** The areas in the order the Tasks page lists them: the team's own jobs, then the questions on build work, then documents. */
export const teamWorkAreaOrder: TeamWorkArea[] = [
	departments.administration,
	departments.sales,
	departments.marketing,
	departments.development,
	departments.infrastructure,
	documentInputArea
];

export const teamWorkAreaLabels: Record<TeamWorkArea, string> = { ...departmentLabels, documents: 'Documents' };

/** What the Tasks page says of input asked on a document where a task would show its status, since a request has none. */
export const inputAskedStatusLabel = 'Input asked';
