import { deleteTaskAttachment } from '$lib/server/projects/deleteTaskAttachment';
import { findTaskAttachment } from '$lib/server/projects/findTaskAttachment';
import { isUuid } from '$lib/data/isUuid';
import { readText } from '../actionTypes';
import { refusedBecause, removedAnswer } from './uploadBoxOutcomes';
import type { UploadBoxStep } from './uploadBoxFileSteps';

export const notAddedByYou = 'That file was not added by you, or it has already gone from the task.';

/** Takes a file the person put on the task back off it: only one they added themselves. */
export const removeBoxFile: UploadBoxStep = async (caller, task, input) => {
	const attachmentId = readText(input, 'attachmentId');
	if (!isUuid(attachmentId)) return refusedBecause(notAddedByYou);
	const attachment = await findTaskAttachment(caller.supabase, task.id, attachmentId);
	if (attachment === null) return refusedBecause(notAddedByYou);
	const wasAddedByThem = attachment.uploadedBy === caller.accountId;
	if (!wasAddedByThem) return refusedBecause(notAddedByYou);
	await deleteTaskAttachment(caller.supabase, attachment);
	return removedAnswer;
};
