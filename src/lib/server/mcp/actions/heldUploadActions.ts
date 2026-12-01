import { answerWithStoredFile } from './storedFileAnswer';
import { describeHeldUploads, heldUploadFiledSentence, noSuchHeldUpload } from './describeHeldUploads';
import { isUuid } from '$lib/data/isUuid';
import { fileHeldUpload } from '$lib/server/heldUploads/fileHeldUpload';
import { findArrivedUpload } from './findArrivedUpload';
import { listHeldUploads } from '$lib/server/heldUploads/listHeldUploads';
import { noSuchTask } from './describeTask';
import { objectSchema, proseField, readText, textField } from '../actionTypes';
import { validateNote, postClaudeNote } from './claudeNote';
import { reachableTask } from '../projectAccess';
import type { McpAction } from '../actionTypes';

const uploadIdField = textField('The held upload’s id, as list_held_uploads gives it');

export const heldUploadActions: McpAction[] = [
	{
		name: 'list_held_uploads',
		area: 'tasks',
		audience: 'everyone',
		isWrite: false,
		summary: 'list the files the person added to the upload box for the whole chat, not yet on a task',
		guidance:
			'The box show_chat_upload_box draws holds every file the person adds until you file it. ' +
			'Open each with read_held_upload, then put it on its task with file_held_upload.',
		inputSchema: objectSchema({}),
		run: async (caller) => describeHeldUploads(await listHeldUploads(caller.supabase, caller.accountId))
	},
	{
		name: 'read_held_upload',
		area: 'tasks',
		audience: 'everyone',
		isWrite: false,
		summary: 'open one file held in the chat’s upload box, to see what it shows',
		guidance: 'Answers as read_task_attachment does: an image as the image, a document as its text.',
		inputSchema: objectSchema({ uploadId: uploadIdField }, ['uploadId']),
		run: async (caller, input) => {
			const upload = await findArrivedUpload(caller, input);
			if (upload === null) return noSuchHeldUpload;
			return answerWithStoredFile(caller.supabase, upload);
		}
	},
	{
		name: 'file_held_upload',
		area: 'tasks',
		audience: 'everyone',
		isWrite: true,
		summary: 'put a file from the chat’s upload box on the task it belongs to, saying what it shows',
		guidance:
			'Look at the file with read_held_upload first. whatItShows is posted on the task beside ' +
			'it, so say plainly what the file shows and why it matters to the task. The file goes on ' +
			'under the person who added it. Filed on the wrong task, it moves with move_task_attachment.',
		inputSchema: objectSchema(
			{
				uploadId: uploadIdField,
				taskId: textField('The task the file belongs on'),
				whatItShows: proseField('One line on what the file shows')
			},
			['uploadId', 'taskId', 'whatItShows']
		),
		run: async (caller, input) => {
			const note = readText(input, 'whatItShows');
			const refusal = validateNote(note);
			if (refusal !== null) return refusal;
			const upload = await findArrivedUpload(caller, input);
			if (upload === null) return noSuchHeldUpload;
			const taskId = readText(input, 'taskId');
			const task = isUuid(taskId) ? await reachableTask(caller, taskId) : null;
			if (task === null) return noSuchTask;
			await fileHeldUpload(caller.supabase, upload, task.id);
			await postClaudeNote(caller, task.id, `Added **${upload.filename}**: ${note}`);
			return heldUploadFiledSentence(upload, task);
		}
	}
];
