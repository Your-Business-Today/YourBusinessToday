import { keptDateOf, keptTextOf } from '../variations/variationReadings';
import type { ArchivedStrategy } from './salesStrategy';

type Fact = { label: string; value: string };

/** The strategy's argument, in the order and under the labels the portal's panel used. */
export function strategyArgumentOf(strategy: ArchivedStrategy): Fact[] {
	return [
		{ label: 'The brief — the idea in our words', value: keptTextOf(strategy.brief) },
		{ label: 'Hypothesis — why these people, why now', value: keptTextOf(strategy.hypothesis) },
		{ label: 'Evidence', value: keptTextOf(strategy.evidence) },
		{ label: 'Proposition', value: keptTextOf(strategy.proposition) },
		{ label: 'Audience', value: strategy.audienceName },
		{ label: 'Channel', value: strategy.channelName },
		{ label: 'Where', value: keptTextOf(strategy.targetArea) },
		{ label: 'Since', value: keptDateOf(strategy.createdAt) }
	];
}
