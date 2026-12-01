import { describeByteCount, maxAttachmentByteCount } from '$lib/data/taskAttachmentRules';
import { objectSchema } from '../actionTypes';
import { showChatUploadBoxToolName, showUploadBoxToolName } from './uploadBoxNames';
import { uploadBoxResource } from './uploadBoxResource';
import type { McpTool } from '../mcpTools';

const { uri: uploadBoxPage } = uploadBoxResource;

/** What Claude is told once the chat's box is asked for. A task's box has an upload page to fall back on; this one has none. */
export const chatUploadBoxSentence = [
	'An upload box for the whole chat is drawn only in a chat the person started themselves in ' +
		'Claude on the web, on desktop or on mobile. There, ask them to drop, paste or choose every ' +
		`file at once, up to ${describeByteCount(maxAttachmentByteCount)} each: each is held for ` +
		'them until you file it.',
	'When they say the files are in, call list_held_uploads, open each with read_held_upload and ' +
		'look at it, then put it on the task it belongs to with file_held_upload, saying in a line ' +
		'what it shows. One you cannot place, ask them about. A file filed on the wrong task moves ' +
		'with move_task_attachment, never by uploading it again.',
	`A scheduled chat and Claude Code draw no box: there call ${showUploadBoxToolName} for each ` +
		'task instead, whose answer carries a page that works in their browser.'
].join('\n');

/** Draws the same box as a task's, opened on no task, so it holds the files for the whole chat. */
export const chatUploadBoxTool: McpTool = {
	name: showChatUploadBoxToolName,
	title: 'Show one upload box for the whole chat',
	description:
		'Show the person one box in the conversation that takes all their files at once, for ' +
		'several tasks, instead of one box per task. Use it when they have images or files for ' +
		'more than one task, or have not said which task each is for. You then look at each and ' +
		'file it on its task yourself. For files that all go on one task, show_task_upload_box.',
	inputSchema: objectSchema({}),
	annotations: { readOnlyHint: true },
	meta: {
		ui: { resourceUri: uploadBoxPage, visibility: ['model', 'app'] },
		'ui/resourceUri': uploadBoxPage
	},
	run: async () => chatUploadBoxSentence
};
