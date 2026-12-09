import type { SupabaseClient } from '@supabase/supabase-js';
import { everySalesSkillKey, salesSkillPurposes, salesSkillTitles, type SalesSkillKey } from '$lib/data/salesSkills/salesSkillKeys';
import type { SalesSkill, SalesSkillVersion } from '$lib/data/salesSkills/salesSkillVersion';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { firstSalesSkillWording } from './firstWording/firstSalesSkillWording';
import { parseSalesSkillRecord, salesSkillColumns, salesSkillTable } from './salesSkillRecord';

/** Every wording a skill has had, latest first; none before 0334 has run. */
export async function readSalesSkillHistory(supabase: SupabaseClient, key: SalesSkillKey): Promise<SalesSkillVersion[]> {
	const { data, error } = await supabase
		.from(salesSkillTable)
		.select(salesSkillColumns)
		.eq('skill_key', key)
		.order('saved_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const versions = (data ?? []).map((row) => parseSalesSkillRecord(row as Record<string, unknown>));
	return versions.filter((version) => version !== null);
}

/** The wording the skill has now: the latest saved, or its first wording while nothing is saved. */
export async function readSalesSkillWording(supabase: SupabaseClient, key: SalesSkillKey): Promise<string> {
	const [latest] = await readSalesSkillHistory(supabase, key);
	return latest?.wording ?? firstSalesSkillWording[key];
}

/** One saved wording by its id, or null when none has it. */
export async function readSalesSkillVersion(supabase: SupabaseClient, versionId: string): Promise<SalesSkillVersion | null> {
	const { data, error } = await supabase.from(salesSkillTable).select(salesSkillColumns).eq('id', versionId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	if (data === null) return null;
	return parseSalesSkillRecord(data as Record<string, unknown>);
}

/** Every sales skill as it stands, with its history. */
export async function readSalesSkills(supabase: SupabaseClient): Promise<SalesSkill[]> {
	return Promise.all(everySalesSkillKey.map((key) => readSalesSkill(supabase, key)));
}

async function readSalesSkill(supabase: SupabaseClient, key: SalesSkillKey): Promise<SalesSkill> {
	const history = await readSalesSkillHistory(supabase, key);
	const [latest] = history;
	const wording = latest?.wording ?? firstSalesSkillWording[key];
	return { key, title: salesSkillTitles[key], purpose: salesSkillPurposes[key], wording, history };
}
