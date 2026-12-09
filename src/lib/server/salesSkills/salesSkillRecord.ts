import { isSalesSkillKey } from '$lib/data/salesSkills/salesSkillKeys';
import type { SalesSkillVersion } from '$lib/data/salesSkills/salesSkillVersion';

export const salesSkillTable = 'sales_skill_versions';

export const salesSkillColumns = 'id, skill_key, wording, saved_by_name, saved_at';

/** A row of sales_skill_versions as the site reads it; null for a row whose skill the site no longer knows. */
export function parseSalesSkillRecord(row: Record<string, unknown>): SalesSkillVersion | null {
	const key = String(row.skill_key ?? '');
	if (!isSalesSkillKey(key)) return null;
	return {
		id: String(row.id),
		key,
		wording: String(row.wording ?? ''),
		savedByName: (row.saved_by_name as string | null) ?? null,
		savedAt: String(row.saved_at)
	};
}
