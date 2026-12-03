import type { CapturePageKind } from '$lib/data/captureRules';
import type { StoredFile } from '$lib/server/projects/attachmentRecord';

/** One screenshot kept on a person or a lead, and who supplied it. */
export type Capture = StoredFile & {
	id: string;
	personId: string | null;
	clientId: string | null;
	pageKind: CapturePageKind;
	pageAddress: string | null;
	whatItShows: string;
	suppliedBy: string | null;
	suppliedAt: string;
};

/** A capture with the name of the staff member who supplied it, as a page or the connector shows it. */
export type ShownCapture = Capture & { suppliedByName: string };

export const capturesTable = 'prospect_captures';

export function parseCaptureRecord(row: Record<string, unknown>): Capture {
	return {
		id: row.id as string,
		personId: (row.person_id as string | null) ?? null,
		clientId: (row.client_id as string | null) ?? null,
		pageKind: row.page_kind as CapturePageKind,
		pageAddress: (row.page_address as string | null) ?? null,
		whatItShows: row.what_it_shows as string,
		filename: row.filename as string,
		mimeType: row.mime_type as string,
		byteCount: Number(row.byte_count),
		storagePath: row.storage_path as string,
		suppliedBy: (row.supplied_by as string | null) ?? null,
		suppliedAt: row.supplied_at as string
	};
}
