import { everySalesSkillKey, isSalesSkillKey } from '$lib/data/salesSkills/salesSkillKeys';
import { salesSkillFields, salesSkillRefusals } from '$lib/data/salesSkills/salesSkillRules';
import { savedLineOf } from '$lib/data/salesSkills/salesSkillSavedLine';
import type { SalesSkill, SalesSkillVersion } from '$lib/data/salesSkills/salesSkillVersion';
import { readSalesSkills, readSalesSkillVersion } from '$lib/server/salesSkills/readSalesSkills';
import { objectSchema, readOptionalText, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { salesSkillGuidance } from './salesSkillGuidance';

const keyField = textField(`The skill, one of: ${everySalesSkillKey.join(', ')}`);

/** The sales skills that write to prospects, read by staff over the connector as on the Skills page. */
export const salesSkillReadingActions: McpAction[] = [
	{
		name: 'list_approach_skills',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'the sales skills that write our approach emails: what each decides, who saved it last and when',
		guidance: salesSkillGuidance,
		inputSchema: objectSchema({}),
		run: async (caller) => (await readSalesSkills(caller.supabase)).map(describeSkill).join('\n')
	},
	{
		name: 'read_approach_skill',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'the whole wording of one sales skill as it stands, or of one earlier version of it',
		guidance: salesSkillGuidance,
		inputSchema: objectSchema(
			{ [salesSkillFields.key]: keyField, [salesSkillFields.versionId]: textField('An earlier version, as list_approach_skill_history gives it; leave out for the wording now') },
			[salesSkillFields.key]
		),
		run: readSkill
	},
	{
		name: 'list_approach_skill_history',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'every wording one sales skill has had, latest first, with who saved each and when',
		guidance: salesSkillGuidance,
		inputSchema: objectSchema({ [salesSkillFields.key]: keyField }, [salesSkillFields.key]),
		run: listHistory
	}
];

function describeSkill(skill: SalesSkill): string {
	const [latest] = skill.history;
	return `- ${skill.key}: ${skill.title}. ${skill.purpose} ${savedLineOf(latest)}.`;
}

async function skillNamed(caller: McpCaller, input: Record<string, unknown>): Promise<SalesSkill | null> {
	const key = readText(input, salesSkillFields.key);
	if (!isSalesSkillKey(key)) return null;
	const skills = await readSalesSkills(caller.supabase);
	return skills.find((skill) => skill.key === key) ?? null;
}

async function readSkill(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const skill = await skillNamed(caller, input);
	if (skill === null) return salesSkillRefusals.keyUnknown;
	const versionId = readOptionalText(input, salesSkillFields.versionId);
	const [latest] = skill.history;
	if (versionId === null) return `${skill.title} (${savedLineOf(latest)}):\n\n${skill.wording}`;
	const version = await readSalesSkillVersion(caller.supabase, versionId);
	if (version === null || version.key !== skill.key) return salesSkillRefusals.versionUnknown;
	return `${skill.title}, version ${version.id} (${savedLineOf(version)}):\n\n${version.wording}`;
}

async function listHistory(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const skill = await skillNamed(caller, input);
	if (skill === null) return salesSkillRefusals.keyUnknown;
	const { history, title } = skill;
	if (history.length === 0) return `${title} has only its first wording, not yet saved in the database.`;
	return history.map(describeVersion).join('\n');
}

function describeVersion(version: SalesSkillVersion, index: number): string {
	const { id, wording } = version;
	const standing = index === 0 ? ' (in use now)' : '';
	return `- ${id}: ${savedLineOf(version)}, ${wording.length} characters${standing}`;
}
