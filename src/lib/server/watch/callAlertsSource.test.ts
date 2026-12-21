import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { callAlertsSourceName } from './callAlertsSource';
import { callArchiveSourceName } from './callArchiveSource';

type Knock = { path: string; schedule: string };

const knocks = (JSON.parse(readFileSync('vercel.json', 'utf8')) as { crons: Knock[] }).crons;

function schedulesOf(sourceName: string): string[] {
	return knocks.filter((knock) => knock.path === `/api/watch/${sourceName}`).map((knock) => knock.schedule);
}

describe('the same-day call alerts on Vercel', () => {
	it('are knocked through the day and after the office closes, so a failed call or a quiet line is told the same day', () => {
		expect(schedulesOf(callAlertsSourceName)).toEqual(['0 12 * * *', '0 16 * * *', '0 19 * * *']);
	});

	it('each follow a fetch of the call archive, so the calls they read are the latest', () => {
		expect(schedulesOf(callArchiveSourceName)).toEqual(['47 5 * * *', '47 11 * * *', '47 15 * * *', '47 18 * * *']);
	});
});
