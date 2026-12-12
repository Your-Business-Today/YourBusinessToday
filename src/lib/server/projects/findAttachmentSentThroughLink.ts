import { findTaskAttachment } from './findTaskAttachment';
import { taskUploadLinkStart } from './taskUploadLink';
import type { TaskAttachment } from './attachmentRecord';
import type { UploadLinkHolder } from '$lib/server/auth/resolveUploadLinkHolder';

/**
 * The attachment an upload page put on its task, while the link is still the one it came
 * through: started by the link's holder, on the link's task, since the link was made. A file
 * anyone else added, or one added before this link, is out of the page's reach.
 */
export async function findAttachmentSentThroughLink(
	{ caller, task, link }: UploadLinkHolder,
	uploadId: string
): Promise<TaskAttachment | null> {
	const { data, error } = await caller.supabase
		.from('task_upload_grants')
		.select('id')
		.eq('id', uploadId)
		.eq('task_id', task.id)
		.eq('granted_to', caller.accountId)
		.gte('created_at', taskUploadLinkStart(link))
		.maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return findTaskAttachment(caller.supabase, task.id, uploadId);
}
