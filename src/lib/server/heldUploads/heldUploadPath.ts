import { safeStorageFilename } from '$lib/server/storage/safeStorageFilename';

const heldFolder = 'held';

/** Held files lie in the task-attachments bucket under their person, and stay where they are once filed. */
export function heldUploadStoragePath(heldFor: string, uploadId: string, filename: string): string {
	return `${heldFolder}/${heldFor}/${uploadId}/${safeStorageFilename(filename)}`;
}
