import { findTaskAttachment } from '$lib/server/projects/findTaskAttachment';
import { isUuid } from '$lib/data/isUuid';
import { moveTaskAttachment } from '$lib/server/projects/moveTaskAttachment';
import { noSuchAttachment } from './describeAttachments';
import { noSuchTask } from './describeTask';
import { objectSchema, readText, textField } from '../actionTypes';
import { postClaudeNote } from './claudeNote';
import { reachableTask } from '../projectAccess';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const sameTask = 'The file is already on that task.';

async function taskNamedBy(caller: McpCaller, input: Record<string, unknown>, field: string) {
	const taskId = readText(input, field);
	if (!isUuid(taskId)) return null;
	return reachableTask(caller, taskId);
}

export const taskAttachmentMoveAction: McpAction = {
	name: 'move_task_attachment',
	area: 'tasks',
	audience: 'everyone',
	isWrite: true,
	summary: 'move a file that went on the wrong task to the task it belongs to',
	guidance:
		'The file itself is not uploaded again: it keeps who added it and when, and only the task ' +
		'it is on changes. A line saying it moved is posted on both tasks.',
	inputSchema: objectSchema(
		{
			taskId: textField('The task the file is on now'),
			attachmentId: textField('The attachment id, as read_task lists it'),
			toTaskId: textField('The task the file belongs on')
		},
		['taskId', 'attachmentId', 'toTaskId']
	),
	run: async (caller, input) => {
		const fromTask = await taskNamedBy(caller, input, 'taskId');
		const toTask = await taskNamedBy(caller, input, 'toTaskId');
		if (fromTask === null || toTask === null) return noSuchTask;
		if (fromTask.id === toTask.id) return sameTask;
		const attachmentId = readText(input, 'attachmentId');
		if (!isUuid(attachmentId)) return noSuchAttachment;
		const attachment = await findTaskAttachment(caller.supabase, fromTask.id, attachmentId);
		if (attachment === null) return noSuchAttachment;
		await moveTaskAttachment(caller.supabase, attachment.id, fromTask.id, toTask.id);
		const file = `**${attachment.filename}**`;
		await postClaudeNote(caller, toTask.id, `Moved ${file} here from "${fromTask.title}".`);
		await postClaudeNote(caller, fromTask.id, `Moved ${file} to "${toTask.title}", where it belongs.`);
		return `"${attachment.filename}" is now on "${toTask.title}" (attachment id: ${attachment.id}).`;
	}
};
