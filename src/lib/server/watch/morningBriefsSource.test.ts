import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { morningBriefsSourceName } from './morningBriefsSource';

type Knock = { path: string; schedule: string };

const knocks = (JSON.parse(readFileSync('vercel.json', 'utf8')) as { crons: Knock[] }).crons;

describe('the morning briefs on Vercel', () => {
	it('are knocked at ten past six and seven UTC, so one lands at ten past seven UK time all year', () => {
		const briefKnocks = knocks.filter((knock) => knock.path === `/api/watch/${morningBriefsSourceName}`).map((knock) => knock.schedule);
		expect(briefKnocks).toEqual(['10 6 * * *', '10 7 * * *']);
	});
});
