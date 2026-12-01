import { describeByteCount } from '$lib/data/taskAttachmentRules';
import { formatBritishDate } from '$lib/data/britishDate';
import type { ArrivedUpload } from '$lib/server/heldUploads/heldUploadRecord';
import type { ProjectTask } from '$lib/server/projects/taskRecord';

export const noSuchHeldUpload =
	'No file waiting in your chat’s upload box has that id. Call list_held_uploads to see what is there; ' +
	'one already filed is on its task, and moves with move_task_attachment.';

export function describeHeldUploads(uploads: ArrivedUpload[]): string {
	if (uploads.length === 0) {
		return 'Nothing is waiting in the upload box for the whole chat. Ask the person to add their files there.';
	}
	const lines = uploads.map(
		(upload) =>
			`- ${upload.filename} (${describeByteCount(upload.byteCount)}, ${upload.mimeType}, ` +
			`added on ${formatBritishDate(upload.createdAt)}; upload id: ${upload.id})`
	);
	const heading = 'Waiting in the upload box for the whole chat — open each with read_held_upload:';
	return [heading, ...lines].join('\n');
}

export function heldUploadFiledSentence(upload: ArrivedUpload, task: ProjectTask): string {
	return (
		`"${upload.filename}" is on "${task.title}" (attachment id: ${upload.id}), with your line ` +
		'on what it shows posted beside it.'
	);
}
