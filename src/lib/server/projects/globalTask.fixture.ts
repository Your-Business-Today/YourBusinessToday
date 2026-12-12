import { parseTaskRecord } from './taskRecord';
import type { GlobalTask } from './getGlobalTaskPage';

/** An administration task in the backlog of the project, as the lists across projects read one. */
export function taskOn(project: { id: string; name: string }, id: string, title: string): GlobalTask {
	const row = { id, title, status: 'backlog', kind: 'work', department: 'administration', project_id: project.id };
	return { ...parseTaskRecord(row), projectName: project.name, projectOwnerId: null, requesterName: null, waitsFor: null };
}
