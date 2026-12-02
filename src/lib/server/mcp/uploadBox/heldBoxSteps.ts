import { attachedAs, refusedBecause, uploadBoxOutcomes } from './uploadBoxOutcomes';
import { describeByteCount, maxAttachmentByteCount, maxInlineAttachmentByteCount } from '$lib/data/taskAttachmentRules';
import { findHeldUpload } from '$lib/server/heldUploads/findHeldUpload';
import { isUuid } from '$lib/data/isUuid';
import { namedFile, notStartedHere, tooBigToRelay } from './uploadBoxFileSteps';
import { openHeldUploadGrant } from '$lib/server/heldUploads/openHeldUploadGrant';
import { readText } from '../actionTypes';
import { recordHeldUpload } from '$lib/server/heldUploads/recordHeldUpload';
import { recordingRefusal } from '$lib/server/projects/recordingRefusal';
import { storeHeldUpload } from '$lib/server/heldUploads/storeHeldUpload';
import { uploadRecordingStatuses } from '$lib/server/projects/recordGrantedUpload';
import { validateAttachmentUpload } from '$lib/data/validateAttachmentUpload';
import type { McpCaller } from '../resolveMcpCaller';
import type { McpDataAnswer } from '../mcpContent';
import type { UploadBoxStepName } from './uploadBoxNames';

type HeldBoxStep = (caller: McpCaller, input: Record<string, unknown>) => Promise<McpDataAnswer>;

/** What the box for the whole chat is called where a task's box shows the task's title. */
export const chatBoxPlaceName = 'this chat';

/** Tells the box how big a file may be. The chat's box has no upload page: that is a task's. */
const openChatBox: HeldBoxStep = async () => ({
	data: {
		outcome: uploadBoxOutcomes.opened,
		placeName: chatBoxPlaceName,
		uploadPage: '',
		largestFile: describeByteCount(maxAttachmentByteCount),
		largestFileBytes: maxAttachmentByteCount,
		largestRelayedFileBytes: maxInlineAttachmentByteCount
	}
});

const grantHeldUpload: HeldBoxStep = async (caller, input) => {
	const upload = { ...namedFile(input), byteCount: Number(input.byteCount) };
	const problem = validateAttachmentUpload(upload);
	if (problem !== null) return refusedBecause(problem);
	const grant = await openHeldUploadGrant(caller.supabase, caller.accountId, upload);
	const { grantId: uploadId, uploadUrl } = grant;
	return { data: { outcome: uploadBoxOutcomes.granted, uploadId, uploadUrl } };
};

const recordHeld: HeldBoxStep = async (caller, input) => {
	const uploadId = readText(input, 'uploadId');
	if (!isUuid(uploadId)) return refusedBecause(notStartedHere);
	const upload = await findHeldUpload(caller.supabase, caller.accountId, uploadId);
	if (upload === null) return refusedBecause(notStartedHere);
	const recording = await recordHeldUpload(caller.supabase, upload);
	if (recording.status !== uploadRecordingStatuses.recorded) {
		return refusedBecause(recordingRefusal(recording) ?? notStartedHere);
	}
	const { byteCount } = recording;
	return attachedAs({ attachmentId: upload.id, filename: upload.filename, byteCount });
};

const attachHeld: HeldBoxStep = async (caller, input) => {
	const bytes = Buffer.from(readText(input, 'contentBase64'), 'base64');
	const upload = { ...namedFile(input), byteCount: bytes.byteLength };
	const problem = validateAttachmentUpload(upload);
	if (problem !== null) return refusedBecause(problem);
	if (upload.byteCount > maxInlineAttachmentByteCount) return refusedBecause(tooBigToRelay);
	const uploadId = await storeHeldUpload(caller.supabase, caller.accountId, { ...upload, bytes });
	return attachedAs({ attachmentId: uploadId, filename: upload.filename, byteCount: upload.byteCount });
};

export const heldStepsByName: Record<UploadBoxStepName, HeldBoxStep> = {
	open: openChatBox,
	grant: grantHeldUpload,
	record: recordHeld,
	attach: attachHeld
};
