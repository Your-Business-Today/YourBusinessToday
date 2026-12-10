import { describe, expect, it } from 'vitest';
import { agentSkillKeyPattern } from '$lib/data/agentSkills/agentSkillRules';
import { agentSkillActions } from '$lib/server/mcp/actions/agentSkillActions';
import { agentSkills, everyAgentSkillKey } from './agentSkills';

const actionNamed = /\b(?:read|record|list|set)_agent_skill[a-z_]*\b/g;
const offeredNames = new Set(agentSkillActions.map((action) => action.name));

describe('the agent skills YBT serves', () => {
	it('has unique keys that fit the column', () => {
		expect(new Set(everyAgentSkillKey).size).toBe(everyAgentSkillKey.length);
		everyAgentSkillKey.forEach((key) => expect(key).toMatch(agentSkillKeyPattern));
	});

	it.each(agentSkills)('gives $title a ybt- command and a prompt that records its run', (skill) => {
		const { command } = skill;
		expect(command.name).toMatch(/^ybt-/);
		expect(skill.prompt).toContain('record_agent_skill_run');
	});

	it.each(agentSkills)('names in $title only agent skill actions the connector offers', (skill) => {
		const { prompt, command } = skill;
		const named = [...`${prompt} ${command.text}`.matchAll(actionNamed)].map(([name]) => name);
		named.forEach((name) => expect(offeredNames.has(name)).toBe(true));
	});

	it.each(agentSkills)('keeps $title about the work, not about blaming anyone', (skill) => {
		expect(skill.prompt.toLowerCase()).not.toContain('blame');
	});
});
