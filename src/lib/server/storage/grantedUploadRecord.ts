import type { GrantedUpload } from './recordArrivedUpload';

/** The columns a granted upload is read with, whether or not its file has arrived. */
export const grantedUploadColumns = 'id, storage_path, expires_at, recorded_at';

/** The upload granted for a kept file, from its row. */
export function parseGrantedUpload(row: Record<string, unknown>): GrantedUpload {
	return {
		id: row.id as string,
		storagePath: row.storage_path as string,
		expiresAt: row.expires_at as string,
		recordedAt: (row.recorded_at as string | null) ?? null
	};
}
