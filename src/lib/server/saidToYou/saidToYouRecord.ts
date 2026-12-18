import { parseSaidToYouReason, saidToYouReasons, type SaidToYouReason } from '$lib/data/saidToYou';
import { parseTaskStatus, type TaskStatus } from '$lib/data/taskStatus';

/** One thing said to a person, as said_to_person reads it: why it is theirs, where it was said, by whom and when. */
export type SaidLine = {
	id: string;
	reason: SaidToYouReason;
	subjectKind: 'goal' | 'task';
	subjectId: string;
	subjectTitle: string;
	taskStatus: TaskStatus | null;
	projectId: string;
	projectName: string;
	authorAccountId: string | null;
	body: string;
	createdAt: string;
};

/** Everything said to a person on one goal or task since they last looked: the latest of it, why, and how much. */
export type SaidToYou = Omit<SaidLine, 'id'> & { latestId: string; count: number; authorName: string };

type SaidRow = Record<string, unknown>;

export function parseSaidLine(row: SaidRow): SaidLine | null {
	const reason = parseSaidToYouReason(row.reason);
	if (reason === null) return null;
	const taskId = row.task_id as string | null;
	const goalId = row.goal_id as string | null;
	const isOnTask = taskId !== null;
	return {
		id: String(row.id),
		reason,
		subjectKind: isOnTask ? 'task' : 'goal',
		subjectId: taskId ?? goalId ?? '',
		subjectTitle: String(row.subject_title ?? ''),
		taskStatus: isOnTask ? parseTaskStatus(row.task_status) : null,
		projectId: String(row.project_id),
		projectName: String(row.project_name ?? ''),
		authorAccountId: (row.author_account_id as string | null) ?? null,
		body: String(row.body ?? ''),
		createdAt: String(row.created_at)
	};
}

const reasonsByWeight: SaidToYouReason[] = [saidToYouReasons.answer, saidToYouReasons.addressed, saidToYouReasons.given];

/** The lines gathered by goal or task, newest first, each under the weightiest reason any of its lines has. */
export function saidToYouBySubject(lines: SaidLine[]): SaidToYou[] {
	const newestFirst = [...lines].sort((left, right) => right.createdAt.localeCompare(left.createdAt));
	const bySubject = new Map<string, SaidLine[]>();
	newestFirst.forEach((line) => bySubject.set(line.subjectId, [...(bySubject.get(line.subjectId) ?? []), line]));
	return [...bySubject.values()].map(gathered);
}

function gathered(subjectLines: SaidLine[]): SaidToYou {
	const [{ id, ...latest }] = subjectLines;
	const reasons = subjectLines.map((line) => line.reason);
	const reason = reasonsByWeight.find((weighty) => reasons.includes(weighty)) ?? latest.reason;
	return { ...latest, reason, latestId: id, count: subjectLines.length, authorName: '' };
}
