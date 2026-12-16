import { accountNameLookup } from '$lib/data/accountNames';
import { formatBritishDate } from '$lib/data/britishDate';
import { countOf } from '$lib/data/countOf';
import { taskStatusLabels } from '$lib/data/taskStatus';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { OwedTasks } from './owedTasks';

const longestExcerpt = 240;
const lineBreaks = /\s*\n\s*/g;

export const unnamedAccountNotice =
	'Tasks titled with your name were not looked for: your account has no name. Ask the person ' +
	'the first name people write in task titles for them and call this again with name. They can ' +
	'set their name once at https://www.yourbusiness.today/account so it is found every time.';

export const assignedTasksHeading = 'Tasks assigned to you';

export const followUpTasksHeading = 'Tasks back with you: an ask of yours answered, or a job you raised that nobody took';

/** The heading over the tasks whose title names the person without being assigned to them. */
export function namedTasksHeading(titleName: string): string {
	return `Tasks that name ${titleName}, not assigned to you`;
}

/** The tasks a person owes, each with its project and the latest message said on it. */
export function describeOwedTasks(owed: OwedTasks): string[] {
	return [...assignedSection(owed), ...followUpSection(owed), ...namedSection(owed)];
}

export function assignedSection(owed: OwedTasks): string[] {
	const heading = countedHeading(assignedTasksHeading, owed.assigned);
	return [heading, ...owed.assigned.map((task) => owedTaskLine(task, owed)), ''];
}

export function followUpSection(owed: OwedTasks): string[] {
	const { followUps } = owed;
	if (followUps.length === 0) return [];
	const heading = countedHeading(followUpTasksHeading, followUps);
	return [heading, ...followUps.map((task) => owedTaskLine(task, owed)), ''];
}

export function namedSection(owed: OwedTasks): string[] {
	if (owed.name === null) return [unnamedAccountNotice];
	const heading = countedHeading(namedTasksHeading(owed.name), owed.named);
	return [heading, ...owed.named.map((task) => owedTaskLine(task, owed))];
}

function countedHeading(heading: string, tasks: GlobalTask[]): string {
	if (tasks.length === 0) return `${heading}: none.`;
	return `${heading} (${tasks.length}):`;
}

function owedTaskLine(task: GlobalTask, owed: OwedTasks): string {
	const status = taskStatusLabels[task.status];
	const where = `"${task.title}" on ${task.projectName}, ${status} (task id: ${task.id})`;
	return `- ${where}. ${whatsNewSentence(task, owed)}`;
}

/** What is new on a task since the person last looked, then the latest message said on it. */
export function whatsNewSentence(task: GlobalTask, owed: OwedTasks): string {
	return `${unreadSentence(task, owed)} ${latestMessageSentence(task, owed)}`;
}

function unreadSentence(task: GlobalTask, owed: OwedTasks): string {
	const unread = owed.unreadByTask.get(task.id);
	if (unread === undefined) return 'Nothing new since you last looked.';
	const notices = countOf(unread.count, 'notice');
	return `New since you last looked: ${notices} unread, the oldest ${formatBritishDate(unread.oldestAt)}.`;
}

function latestMessageSentence(task: GlobalTask, owed: OwedTasks): string {
	const message = owed.latestByTask.get(task.id);
	if (message === undefined) return 'Nothing said on it yet.';
	const authorName = accountNameLookup(owed.accounts)(message.authorAccountId);
	const date = formatBritishDate(message.createdAt);
	return `Latest message, ${authorName}, ${date}: ${excerpt(message.body)}`;
}

export function excerpt(body: string): string {
	const oneLine = body.replace(lineBreaks, ' ').trim();
	if (oneLine.length <= longestExcerpt) return oneLine;
	return `${oneLine.slice(0, longestExcerpt)}…`;
}
