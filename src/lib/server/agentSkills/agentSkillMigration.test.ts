import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { agentSkillCadenceOrder } from '$lib/data/agentSkills/agentSkillCadence';
import { agentSkillKeyPattern, agentSkillRunLimits } from '$lib/data/agentSkills/agentSkillRunRules';

const migration = readFileSync('migrations/0336_agent_skills.sql', 'utf8');

describe('0336 holds the same limits as the door', () => {
	it('limits the outcome and the report link as agentSkillRunLimits does', () => {
		expect(migration).toContain(`char_length(outcome) between 1 and ${agentSkillRunLimits.longestOutcome}`);
		expect(migration).toContain(`char_length(report_url) <= ${agentSkillRunLimits.longestReportUrl}`);
	});

	it('checks the key with the same pattern', () => {
		expect(migration).toContain(`skill_key ~ '${agentSkillKeyPattern.source}'`);
	});

	it('allows the same cadences', () => {
		const allowed = agentSkillCadenceOrder.map((cadence) => `'${cadence}'`).join(', ');
		expect(migration).toContain(`cadence in (${allowed})`);
	});
});
