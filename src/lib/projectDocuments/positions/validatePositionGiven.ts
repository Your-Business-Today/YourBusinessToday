import { contractPositionLimits as limits } from '$lib/data/contractPositionRules';
import { checkOptionalWords, checkRequiredWords } from '$lib/data/fieldChecks';
import type { PositionGiven } from './contractPosition';

export const topicRefusal = `topic is what the position is about, such as Limitation of liability: required, at most ${limits.longestTopic} characters`;
export const stanceRefusal = `stance is what the company wants on it: required, at most ${limits.longestStance} characters`;
export const fallbackRefusal = `fallback is what it would accept at a push: at most ${limits.longestFallback} characters`;

/** A position's words checked against their columns, or the refusal of the first that does not fit. */
export function validatePositionGiven(input: Record<string, unknown>): PositionGiven | string {
	const topic = checkRequiredWords(input.topic, limits.longestTopic, topicRefusal);
	if ('refusal' in topic) return topic.refusal;
	const stance = checkRequiredWords(input.stance, limits.longestStance, stanceRefusal);
	if ('refusal' in stance) return stance.refusal;
	const fallback = checkOptionalWords(input.fallback ?? undefined, limits.longestFallback, fallbackRefusal);
	if ('refusal' in fallback) return fallback.refusal;
	return { topic: topic.value, stance: stance.value, fallback: fallback.value === '' ? null : fallback.value };
}
