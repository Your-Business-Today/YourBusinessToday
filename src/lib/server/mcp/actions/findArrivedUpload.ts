import { findHeldUpload } from '$lib/server/heldUploads/findHeldUpload';
import { hasArrived, type ArrivedUpload } from '$lib/server/heldUploads/heldUploadRecord';
import { isUuid } from '$lib/data/isUuid';
import { readText } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** The held upload the input names, when it is the caller's, has arrived and is not yet on a task. */
export async function findArrivedUpload(
	caller: McpCaller,
	input: Record<string, unknown>
): Promise<ArrivedUpload | null> {
	const uploadId = readText(input, 'uploadId');
	if (!isUuid(uploadId)) return null;
	const upload = await findHeldUpload(caller.supabase, caller.accountId, uploadId);
	if (upload === null || upload.filedAt !== null || !hasArrived(upload)) return null;
	return upload;
}
