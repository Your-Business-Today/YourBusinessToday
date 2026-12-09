import { everySalesSkillKey, salesSkillTitles } from '$lib/data/salesSkills/salesSkillKeys';
import { salesSkillFields, salesSkillLimits, type SalesSkillWording } from '$lib/data/salesSkills/salesSkillRules';
import { restoreSalesSkillVersion, saveSalesSkill } from '$lib/server/salesSkills/saveSalesSkill';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { salesSkillGuidance } from './salesSkillGuidance';
import { salesSkillReadingActions } from './salesSkillReadingActions';

/** Staff change a sales skill's wording over the connector, as on the Skills page; every save is kept. */
const salesSkillWritingActions: McpAction[] = [
	{
		name: 'save_approach_skill',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'save a new wording of a sales skill, which the next approach email drafted is written to',
		guidance: salesSkillGuidance,
		inputSchema: objectSchema(
			{
				[salesSkillFields.key]: textField(`The skill, one of: ${everySalesSkillKey.join(', ')}`),
				[salesSkillFields.wording]: textField(`The whole new wording, at most ${salesSkillLimits.longestWording} characters`)
			},
			[salesSkillFields.key, salesSkillFields.wording]
		),
		run: saveSkill
	},
	{
		name: 'restore_approach_skill_version',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'put an earlier wording of a sales skill back in use, saved again as its latest version',
		guidance: salesSkillGuidance,
		inputSchema: objectSchema(
			{ [salesSkillFields.versionId]: textField('The version to put back, as list_approach_skill_history gives it') },
			[salesSkillFields.versionId]
		),
		run: restoreVersion
	}
];

export const salesSkillActions: McpAction[] = [...salesSkillReadingActions, ...salesSkillWritingActions];

async function saveSkill(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const given = { key: readText(input, salesSkillFields.key), wording: readText(input, salesSkillFields.wording) };
	return describeSaved(await saveSalesSkill(caller.supabase, given, caller.accountId));
}

async function restoreVersion(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const versionId = readText(input, salesSkillFields.versionId);
	return describeSaved(await restoreSalesSkillVersion(caller.supabase, versionId, caller.accountId));
}

function describeSaved(saved: SalesSkillWording | string): string {
	if (typeof saved === 'string') return `${saved} Nothing was saved.`;
	return `Saved "${salesSkillTitles[saved.key]}". The next approach email drafted is written to it; drafts already waiting keep their words until redrafted.`;
}
