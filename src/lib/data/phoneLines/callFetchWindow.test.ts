import { describe, expect, it } from 'vitest';
import { callFetchWindow, callKeptSince, earliestHeldByTheAgent, lostToTheAgentReason } from './callFetchWindow';

const now = new Date('2026-12-18T05:47:00Z');

describe('callFetchWindow', () => {
	it('reads all the voice agent still holds on the first fetch, with nothing before it to lose', () => {
		expect(callFetchWindow(now, null)).toEqual({ from: earliestHeldByTheAgent(now), gap: null });
	});

	it('reads all the agent still holds after a fetch a day ago, naming no gap', () => {
		expect(callFetchWindow(now, '2026-12-17T05:47:00Z').gap).toBeNull();
	});

	it('names the calls between the last fetch and the start of what the agent holds as a gap', () => {
		const window = callFetchWindow(now, '2026-11-20T05:47:00.000Z');
		expect(window.gap).toEqual({ from: '2026-11-20T05:47:00.000Z', to: window.from.toISOString(), reason: lostToTheAgentReason });
	});

	it('starts a few minutes inside the fourteen days the agent keeps, so it never refuses the ask', () => {
		expect(earliestHeldByTheAgent(now).toISOString()).toBe('2026-12-04T05:57:00.000Z');
	});
});

describe('callKeptSince', () => {
	it('keeps a call for 365 days', () => {
		expect(callKeptSince(now).toISOString()).toBe('2025-12-18T05:47:00.000Z');
	});
});
