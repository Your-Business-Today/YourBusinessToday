import type { StaffDocument } from '$lib/data/staff/staffDocument';
import type { StaffDocumentKind } from '$lib/data/staff/staffRules';

export const staffDocumentColumns = 'id, staff_member_id, kind, title, filename, byte_count, recorded_at, storage_path, expires_at';

export function parseStaffDocument(row: Record<string, unknown>): StaffDocument {
	return {
		id: String(row.id),
		staffMemberId: String(row.staff_member_id),
		kind: row.kind as StaffDocumentKind,
		title: String(row.title),
		filename: String(row.filename),
		byteCount: Number(row.byte_count ?? 0),
		recordedAt: String(row.recorded_at)
	};
}
