import type { StoredFile } from '$lib/server/projects/attachmentRecord';

/** A file dropped in the upload box for the whole chat, held for one person until it is filed on a task. */
export type HeldUpload = {
	id: string;
	heldFor: string;
	filename: string;
	mimeType: string;
	byteCount: number | null;
	storagePath: string;
	expiresAt: string;
	recordedAt: string | null;
	filedAt: string | null;
	createdAt: string;
};

/** A held upload whose file has arrived, so its size is known. */
export type ArrivedUpload = HeldUpload & StoredFile;

export const heldUploadsTable = 'held_uploads';

export function parseHeldUploadRecord(row: Record<string, unknown>): HeldUpload {
	const byteCount = row.byte_count;
	return {
		id: row.id as string,
		heldFor: row.held_for as string,
		filename: row.filename as string,
		mimeType: row.mime_type as string,
		byteCount: byteCount === null ? null : Number(byteCount),
		storagePath: row.storage_path as string,
		expiresAt: row.expires_at as string,
		recordedAt: (row.recorded_at as string | null) ?? null,
		filedAt: (row.filed_at as string | null) ?? null,
		createdAt: row.created_at as string
	};
}

export function hasArrived(upload: HeldUpload): upload is ArrivedUpload {
	return upload.recordedAt !== null && upload.byteCount !== null;
}
