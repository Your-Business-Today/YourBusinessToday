import { describe, expect, it } from 'vitest';
import { deployHistoryOf, fixesAfterwardsPhrase } from './deployHistory';

const lastNight = '2026-10-31T00:00:12+00:00';
const nightBefore = '2026-10-30T00:00:09+00:00';
const staged = { id: 'staged', stagedAt: '2026-10-31T15:00:00+00:00', liveAt: null };
const first = { id: 'first', stagedAt: '2026-10-30T15:00:00+00:00', liveAt: lastNight };
const second = { id: 'second', stagedAt: '2026-10-30T16:00:00+00:00', liveAt: lastNight };
const older = { id: 'older', stagedAt: '2026-10-29T16:00:00+00:00', liveAt: nightBefore };

describe('deployHistoryOf', () => {
	it('groups the tasks that went live together, newest deploy first, leaving out work not live yet', () => {
		const deploys = deployHistoryOf([older, staged, first, second], []);
		expect(deploys.map((deploy) => deploy.liveAt)).toEqual([lastNight, nightBefore]);
		expect(deploys[0].tasks.map((task) => task.id)).toEqual(['first', 'second']);
	});

	it('keeps every deploy in the history', () => {
		expect(deployHistoryOf([older, first], [])).toHaveLength(2);
	});

	it('counts each fix against the latest deploy before it was raised, and none raised before the first', () => {
		const fixesRaisedAt = ['2026-10-29T09:00:00+00:00', '2026-10-30T09:00:00+00:00', '2026-10-30T14:00:00+00:00', '2026-11-02T09:00:00+00:00'];
		const deploys = deployHistoryOf([older, first], fixesRaisedAt);
		expect(deploys.map((deploy) => deploy.fixesRaisedAfterwards)).toEqual([1, 2]);
	});

	it('says how many fixes a deploy needed as a phrase', () => {
		expect([0, 1, 4].map(fixesAfterwardsPhrase)).toEqual(['no fixes raised afterwards', '1 fix raised afterwards', '4 fixes raised afterwards']);
	});
});
