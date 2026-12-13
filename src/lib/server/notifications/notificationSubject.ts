import { chatRoomPath } from '$lib/data/chat/chatPaths';
import { projectHref, projectSegments } from '$lib/components/projects/projectAddresses';

export type NotificationSubjectKind = 'task' | 'goal' | 'room' | 'error';

export const notificationSubjectKinds = { task: 'task', goal: 'goal', room: 'room', error: 'error' } as const;

/** What a notification is about, and the page that shows it. */
export type NotificationSubject = {
	kind: NotificationSubjectKind;
	id: string;
	title: string;
	projectId: string;
	organisationId: string;
	path: string;
};

type TitledRow = { title: string; project_id: string } | null;
type ChatRoomRow = { name: string; organisation_id: string } | null;
type ProjectErrorRow = { what_failed: string; project_id: string } | null;

const noProject = '';
const noOrganisation = '';

export function conversationPath(kind: NotificationSubjectKind, projectId: string, subjectId: string): string {
	return `/projects/${projectId}/${kind}s/${subjectId}`;
}

function roomSubjectOf(roomId: string, room: ChatRoomRow): NotificationSubject {
	const organisationId = room?.organisation_id ?? noOrganisation;
	return { kind: 'room', id: roomId, title: room?.name ?? '', projectId: noProject, organisationId, path: chatRoomPath(organisationId, roomId) };
}

function errorSubjectOf(errorId: string, projectError: ProjectErrorRow): NotificationSubject {
	const projectId = projectError?.project_id ?? noProject;
	const path = projectHref(projectId, projectSegments.errors);
	return { kind: 'error', id: errorId, title: projectError?.what_failed ?? '', projectId, organisationId: noOrganisation, path };
}

function titledSubjectOf(kind: 'task' | 'goal', subjectId: string, titled: TitledRow): NotificationSubject {
	const projectId = titled?.project_id ?? noProject;
	const path = conversationPath(kind, projectId, subjectId);
	return { kind, id: subjectId, title: titled?.title ?? '', projectId, organisationId: noOrganisation, path };
}

/** The room, project error, goal or task a notification row is about, from the columns and the rows embedded beside it. */
export function subjectOf(row: Record<string, unknown>): NotificationSubject {
	if (typeof row.chat_room_id === 'string') return roomSubjectOf(row.chat_room_id, row.chat_rooms as ChatRoomRow);
	if (typeof row.project_error_id === 'string') return errorSubjectOf(row.project_error_id, row.project_errors as ProjectErrorRow);
	const goal = row.goals as TitledRow;
	if (goal !== null && goal !== undefined) return titledSubjectOf('goal', row.goal_id as string, goal);
	return titledSubjectOf('task', row.task_id as string, row.tasks as TitledRow);
}
