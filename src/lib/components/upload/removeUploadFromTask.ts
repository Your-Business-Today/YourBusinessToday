import { actionResultTypes } from '$lib/client/actionResultTypes';
import { failureFrom, postAction } from '$lib/components/projects/uploadThroughSignedLink';

const removeUploadAction = '?/removeUpload';
const couldNotRemove = 'That file could not be deleted — try again, or remove it on the task’s own page.';

/** Takes a file this upload page sent back off the task; null when it has gone, else why it has not. */
export async function removeUploadFromTask(uploadId: string): Promise<string | null> {
	const answer = await postAction(removeUploadAction, { uploadId }).catch(() => null);
	if (answer === null) return couldNotRemove;
	if (answer.type === actionResultTypes.success) return null;
	return failureFrom(answer, couldNotRemove).message;
}
