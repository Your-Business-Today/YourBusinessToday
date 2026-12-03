import { describe, expect, it } from 'vitest';
import { describeNetwork } from './describeNetwork';
import type { HeldConnection } from '$lib/server/network/connectionRecord';

const sam = { kind: 'person' as const, id: 'sam', name: 'Sam Rivers', clientId: null };
const alex = { kind: 'person' as const, id: 'alex', name: 'Alex Moore', clientId: null };
const workedWith: HeldConnection = { id: 'c1', from: sam, to: alex, how: 'worked_together', since: '2019', captureId: 'capture-1' };

const route = {
	start: 'person:james',
	steps: [
		{ link: { from: 'person:james', to: 'person:alex', phrase: 'connected', captureId: 'capture-2' }, reached: 'person:alex' },
		{ link: { from: 'person:alex', to: 'person:sam', phrase: 'worked together since 2019', captureId: 'capture-1' }, reached: 'person:sam' }
	],
	names: new Map([['person:james', 'James Beadle'], ['person:alex', 'Alex Moore'], ['person:sam', 'Sam Rivers']])
};

describe("a director's network through the connector", () => {
	it('lists who they are connected to and the warmest way in, each step naming its capture', () => {
		expect(describeNetwork('Sam Rivers', 'sam', [workedWith], route)).toBe(
			[
				"Sam Rivers's network:",
				'Connected to:',
				'- Alex Moore (person alex): worked together since 2019 — capture capture-1',
				'Warmest way in, 2 step(s):',
				'  James Beadle (one of ours)',
				'  → connected → Alex Moore (capture capture-2)',
				'  → worked together since 2019 → Sam Rivers (capture capture-1)'
			].join('\n')
		);
	});

	it('says plainly when there is no way in yet, and how to make one', () => {
		const answer = describeNetwork('Sam Rivers', 'sam', [], null);
		expect(answer).toContain('Connected to: nobody recorded yet.');
		expect(answer).toContain('no route yet from one of our own people to Sam Rivers');
	});
});
