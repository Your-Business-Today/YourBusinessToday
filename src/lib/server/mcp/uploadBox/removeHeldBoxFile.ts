import { deleteHeldUpload } from '$lib/server/heldUploads/deleteHeldUpload';
import { findHeldUpload } from '$lib/server/heldUploads/findHeldUpload';
import { isUuid } from '$lib/data/isUuid';
import { readText } from '../actionTypes';
import { refusedBecause, removedAnswer } from './uploadBoxOutcomes';
import type { HeldBoxStep } from './heldBoxSteps';

const notHeldForYou = 'That file is not held for you, or it has already gone.';
const alreadyFiled =
	'Claude has already put that file on a task — remove it from the task with Claude, or on the task’s page.';

/** Lets go of a file held for the person, before Claude has filed it on any task. */
export const removeHeld: HeldBoxStep = async (caller, input) => {
	const uploadId = readText(input, 'attachmentId');
	if (!isUuid(uploadId)) return refusedBecause(notHeldForYou);
	const upload = await findHeldUpload(caller.supabase, caller.accountId, uploadId);
	if (upload === null) return refusedBecause(notHeldForYou);
	const hasBeenFiled = upload.filedAt !== null;
	if (hasBeenFiled) return refusedBecause(alreadyFiled);
	const wasLetGo = await deleteHeldUpload(caller.supabase, upload);
	return wasLetGo ? removedAnswer : refusedBecause(alreadyFiled);
};
