import { describe, expect, it } from 'vitest';
import { warmestRoute, type NetworkLink } from './networkRoute';

const link = (from: string, to: string, phrase: string): NetworkLink => ({ from, to, phrase, captureId: `${from}-${to}` });

const links = [
	link('james', 'alex', 'connected'),
	link('sam', 'alex', 'worked together'),
	link('sam', 'rivers', 'Managing Director at'),
	link('jeremy', 'fmb', 'member of'),
	link('pat', 'fmb', 'member of'),
	link('pat', 'sam', 'recommended')
];

describe('the warmest way in', () => {
	it('takes the shortest route from any of our own people, either way along each link', () => {
		const route = warmestRoute(links, ['james', 'jeremy'], ['sam']);
		expect(route?.start).toBe('james');
		const steps = route?.steps ?? [];
		expect(steps.map(({ link, reached }) => [link.phrase, reached])).toEqual([
			['connected', 'alex'],
			['worked together', 'sam']
		]);
	});

	it('reaches a company through the people at it', () => {
		const route = warmestRoute(links, ['james'], ['rivers']);
		const steps = route?.steps ?? [];
		expect(steps.map((step) => step.reached)).toEqual(['alex', 'sam', 'rivers']);
	});

	it('is no route at all when nobody of ours is within reach', () => {
		expect(warmestRoute(links, ['nigel'], ['sam'])).toBeNull();
	});

	it('is an empty route when the target is one of our own', () => {
		expect(warmestRoute(links, ['sam'], ['sam'])).toEqual({ start: 'sam', steps: [] });
	});
});
