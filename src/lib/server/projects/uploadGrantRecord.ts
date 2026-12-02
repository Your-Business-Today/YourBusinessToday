import { hasExpired } from '$lib/data/expiry';

export type TaskUploadGrant = {
	id: string;
	taskId: string;
	grantedTo: string;
	filename: string;
	mimeType: string;
	storagePath: string;
	expiresAt: string;
	recordedAt: string | null;
};

export type UploadGrantStanding = 'open' | 'expired' | 'used';

/** Any link that takes one file, once, before it expires. */
export type OneTimeUpload = Pick<TaskUploadGrant, 'expiresAt' | 'recordedAt'>;

export const uploadGrantStandings = { open: 'open', expired: 'expired', used: 'used' } as const;

export const uploadLinkLifetimeMinutes = 15;
export const uploadLinkLifetimeSeconds = uploadLinkLifetimeMinutes * 60;

export function parseUploadGrantRecord(row: Record<string, unknown>): TaskUploadGrant {
	return {
		id: row.id as string,
		taskId: row.task_id as string,
		grantedTo: row.granted_to as string,
		filename: row.filename as string,
		mimeType: row.mime_type as string,
		storagePath: row.storage_path as string,
		expiresAt: row.expires_at as string,
		recordedAt: (row.recorded_at as string | null) ?? null
	};
}

/** Whether a grant can still take its file: once only, and only before it expires. */
export function uploadGrantStanding(grant: OneTimeUpload, now: Date): UploadGrantStanding {
	if (grant.recordedAt !== null) return 'used';
	if (hasExpired(grant.expiresAt, now)) return 'expired';
	return 'open';
}
