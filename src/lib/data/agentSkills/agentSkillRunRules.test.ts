import { describe, expect, it } from 'vitest';
import { agentSkillRefusals, agentSkillRunLimits, validateAgentSkillCadence, validateAgentSkillRun } from './agentSkillRunRules';

const report = 'https://claude.ai/artifact/report';
const goodRun = { outcome: 'Steady: two quotes wait on Jeremy.', reportUrl: report, needsAttention: true };

describe('a run of an agent skill checked against its columns', () => {
	it('passes a good run unchanged', () => {
		expect(validateAgentSkillRun(goodRun)).toEqual(goodRun);
	});

	it.each([
		['an empty outcome', { ...goodRun, outcome: '  ' }, agentSkillRefusals.outcomeMissing],
		['an outcome over the limit', { ...goodRun, outcome: 'a'.repeat(agentSkillRunLimits.longestOutcome + 1) }, agentSkillRefusals.outcomeTooLong],
		['an outcome on two lines', { ...goodRun, outcome: 'One\nTwo' }, agentSkillRefusals.outcomeNotOneLine],
		['a report link that is not https', { ...goodRun, reportUrl: 'http://example.com/report' }, agentSkillRefusals.reportNotSecure],
		['a report link that is not an address', { ...goodRun, reportUrl: 'https://' }, agentSkillRefusals.reportNotSecure],
		['a report link over the limit', { ...goodRun, reportUrl: `${report}/${'a'.repeat(agentSkillRunLimits.longestReportUrl)}` }, agentSkillRefusals.reportTooLong],
		['a needs attention that is not a flag', { ...goodRun, needsAttention: null }, agentSkillRefusals.needsAttentionNotFlag]
	])('refuses %s rather than cutting it to fit', (_case, given, refusal) => {
		expect(validateAgentSkillRun(given)).toBe(refusal);
	});

	it('lets a run go without a report link, which the skill itself may still ask for', () => {
		expect(validateAgentSkillRun({ ...goodRun, reportUrl: '' })).toEqual({ ...goodRun, reportUrl: '' });
	});
});

describe('how often a project expects a skill', () => {
	it('takes a known cadence that changes something', () => {
		expect(validateAgentSkillCadence(' monthly ', 'weekly')).toBe('monthly');
	});

	it('refuses an unknown cadence and one that is already in force', () => {
		expect(validateAgentSkillCadence('daily', 'weekly')).toBe(agentSkillRefusals.cadenceUnknown);
		expect(validateAgentSkillCadence('weekly', 'weekly')).toBe(agentSkillRefusals.cadenceUnchanged);
	});
});
