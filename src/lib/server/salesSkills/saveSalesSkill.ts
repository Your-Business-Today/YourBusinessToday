import type { SupabaseClient } from '@supabase/supabase-js';
import { salesSkillRefusals, validateSalesSkillWording, type SalesSkillWording } from '$lib/data/salesSkills/salesSkillRules';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { readSalesSkillVersion, readSalesSkillWording } from './readSalesSkills';
import { salesSkillTable } from './salesSkillRecord';

/** Keeps a new wording of a skill as its latest version, or answers the sentence saying why nothing was kept. */
export async function saveSalesSkill(
	supabase: SupabaseClient,
	given: Record<string, string>,
	savedBy: string
): Promise<SalesSkillWording | string> {
	const skill = validateSalesSkillWording(given);
	if (typeof skill === 'string') return skill;
	const currentWording = await readSalesSkillWording(supabase, skill.key);
	if (currentWording === skill.wording) return salesSkillRefusals.wordingUnchanged;
	const savedByName = (await getDisplayNameOf(supabase, savedBy)) || null;
	const row = { skill_key: skill.key, wording: skill.wording, saved_by: savedBy, saved_by_name: savedByName };
	const { error } = await supabase.from(salesSkillTable).insert(row);
	if (error) throw error;
	return skill;
}

/** Saves an earlier wording again as the latest, so the history keeps both the change and the way back. */
export async function restoreSalesSkillVersion(
	supabase: SupabaseClient,
	versionId: string,
	savedBy: string
): Promise<SalesSkillWording | string> {
	const version = await readSalesSkillVersion(supabase, versionId);
	if (version === null) return salesSkillRefusals.versionUnknown;
	return saveSalesSkill(supabase, { key: version.key, wording: version.wording }, savedBy);
}
