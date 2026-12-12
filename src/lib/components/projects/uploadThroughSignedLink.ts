import { deserialize } from '$app/forms';
import type { ActionResult } from '@sveltejs/kit';
import { actionResultTypes } from '$lib/client/actionResultTypes';
import { putIntoStorage, putOutcomes, type PutWatching } from '$lib/uploadBox/storagePut.js';
import type { AttachmentUpload } from '$lib/server/projects/attachmentRecord';

export type AttachmentUploadOutcome =
	| { status: 'uploaded'; uploadedId: string }
	| { status: 'stopped' }
	| { status: 'failed'; message: string };

export const uploadOutcomeStatuses = { uploaded: 'uploaded', stopped: 'stopped', failed: 'failed' } as const;

/** The form actions that sign an upload link, and record what was sent to it under the id they gave. */
export type SignedUploadActions = { grant: string; record: string; idField: string };

export const taskAttachmentUploadActions: SignedUploadActions = {
	grant: '?/grantAttachment',
	record: '?/recordAttachment',
	idField: 'attachmentId'
};

/** The page behind an upload link, where the link itself says which task and whose upload it is. */
export const uploadPageActions: SignedUploadActions = {
	grant: '?/grantUpload',
	record: '?/recordUpload',
	idField: 'uploadId'
};

const unknownMimeType = 'application/octet-stream';

/**
 * Sends a file through a link the page's grant action signs; describedAs travels with the grant,
 * such as what the file shows, and watching follows the bytes as they go and can stop them.
 */
export async function uploadThroughSignedLink(
	file: File,
	actions: SignedUploadActions,
	describedAs: Record<string, string> = {},
	watching: PutWatching = {}
): Promise<AttachmentUploadOutcome> {
	const upload = describeUpload(file);
	const grant = await postAction(actions.grant, { ...describedAs, ...upload });
	if (grant.type !== actionResultTypes.success) return failureFrom(grant, 'The upload could not be started.');
	const grantData = grant.data ?? {};
	const sending = await putIntoStorage(String(grantData.uploadUrl), file, upload.mimeType, watching);
	if (sending === putOutcomes.stopped) return { status: 'stopped' };
	if (sending !== putOutcomes.arrived) return { status: 'failed', message: 'The file could not be uploaded.' };
	const uploadedId = String(grantData[actions.idField]);
	const recording = await postAction(actions.record, { ...upload, [actions.idField]: uploadedId });
	if (recording.type !== actionResultTypes.success) return failureFrom(recording, 'The upload could not be saved.');
	return { status: 'uploaded', uploadedId };
}

export function uploadProgressLabel(index: number, fileCount: number, filename: string): string {
	if (fileCount === 1) return `Uploading ${filename}…`;
	return `Uploading ${index + 1} of ${fileCount} — ${filename}…`;
}

export function describeUpload(file: File): AttachmentUpload {
	return {
		filename: file.name,
		mimeType: file.type === '' ? unknownMimeType : file.type,
		byteCount: file.size
	};
}

/** Posts the fields to one of the page's form actions, as the page's own forms would, and reads what it answered. */
export async function postAction(
	action: string,
	fields: Record<string, string | number>
): Promise<ActionResult> {
	const formData = new FormData();
	for (const [fieldName, fieldValue] of Object.entries(fields)) {
		formData.set(fieldName, String(fieldValue));
	}
	const response = await fetch(action, {
		method: 'POST',
		headers: { accept: 'application/json', 'x-sveltekit-action': 'true' },
		cache: 'no-store',
		body: formData
	});
	return deserialize(await response.text());
}

/** The message a refused action gave, or the fallback when it gave none. */
export function failureFrom(result: ActionResult, fallbackMessage: string): { status: 'failed'; message: string } {
	if (result.type !== actionResultTypes.failure) return { status: 'failed', message: fallbackMessage };
	const failureData = result.data ?? {};
	const message = failureData.message;
	return { status: 'failed', message: typeof message === 'string' ? message : fallbackMessage };
}
