import { agentSkillCadenceOrder, isAgentSkillCadence, type AgentSkillCadence } from './agentSkillCadence';

/** The limits of agent_skill_runs (0336), stated once for the connector, the form and the migration. */
export const agentSkillRunLimits = {
	longestOutcome: 280,
	longestReportUrl: 2000
} as const;

export const agentSkillKeyPattern = /^[a-z][a-z0-9_]{1,39}$/;

const secureAddressStart = 'https://';
const lineBreak = /[\n\r]/;

export const agentSkillRefusals = {
	outcomeMissing: 'Give the outcome in one line.',
	outcomeTooLong: `The outcome can be at most ${agentSkillRunLimits.longestOutcome} characters.`,
	outcomeNotOneLine: 'The outcome is one line: take the line breaks out.',
	reportNotSecure: 'The report link must be a full https:// address.',
	reportTooLong: `The report link can be at most ${agentSkillRunLimits.longestReportUrl} characters.`,
	needsAttentionNotFlag: 'needsAttention is true or false.',
	cadenceUnknown: `How often must be one of: ${agentSkillCadenceOrder.join(', ')}.`,
	cadenceUnchanged: 'That is how often the project expects it now.'
} as const;

export type AgentSkillRunGiven = { outcome: string; reportUrl: string; needsAttention: boolean | null };
export type AgentSkillRunToRecord = { outcome: string; reportUrl: string; needsAttention: boolean };

/** A run checked against its columns, or the sentence saying what does not fit. Nothing is cut to fit. */
export function validateAgentSkillRun(given: AgentSkillRunGiven): AgentSkillRunToRecord | string {
	const outcome = given.outcome.trim();
	const reportUrl = given.reportUrl.trim();
	const outcomeRefusal = refusalOfOutcome(outcome);
	if (outcomeRefusal !== null) return outcomeRefusal;
	const reportRefusal = refusalOfReportUrl(reportUrl);
	if (reportRefusal !== null) return reportRefusal;
	if (given.needsAttention === null) return agentSkillRefusals.needsAttentionNotFlag;
	return { outcome, reportUrl, needsAttention: given.needsAttention };
}

function refusalOfOutcome(outcome: string): string | null {
	if (outcome === '') return agentSkillRefusals.outcomeMissing;
	if (lineBreak.test(outcome)) return agentSkillRefusals.outcomeNotOneLine;
	if (outcome.length > agentSkillRunLimits.longestOutcome) return agentSkillRefusals.outcomeTooLong;
	return null;
}

function refusalOfReportUrl(reportUrl: string): string | null {
	if (reportUrl === '') return null;
	if (!isSecureAddress(reportUrl)) return agentSkillRefusals.reportNotSecure;
	if (reportUrl.length > agentSkillRunLimits.longestReportUrl) return agentSkillRefusals.reportTooLong;
	return null;
}

function isSecureAddress(candidate: string): boolean {
	if (!candidate.startsWith(secureAddressStart)) return false;
	try {
		new URL(candidate);
		return true;
	} catch {
		return false;
	}
}

/** The cadence asked for, or the sentence refusing it. */
export function validateAgentSkillCadence(given: string, current: AgentSkillCadence): AgentSkillCadence | string {
	const cadence = given.trim();
	if (!isAgentSkillCadence(cadence)) return agentSkillRefusals.cadenceUnknown;
	if (cadence === current) return agentSkillRefusals.cadenceUnchanged;
	return cadence;
}
