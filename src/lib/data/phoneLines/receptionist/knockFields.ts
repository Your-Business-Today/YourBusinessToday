import { phoneLineLimits, phoneLinePatterns } from '../phoneLineLimits';

/** What a knock on one of the receptionist's doors carries, before it is checked. */
export type KnockFields = Record<string, unknown>;

/** The text in a field, trimmed; empty when the field holds none. */
export function textIn(fields: KnockFields, field: string): string {
	const value = fields[field];
	return typeof value === 'string' ? value.trim() : '';
}

/** Whether a value is an id ElevenLabs gives an agent or a call, and fits the columns that keep one. */
export function isAgentsId(value: unknown): value is string {
	return typeof value === 'string' && value.length <= phoneLineLimits.longestVoiceAgentId && phoneLinePatterns.voiceAgentId.test(value);
}
