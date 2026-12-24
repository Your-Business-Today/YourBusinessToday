import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { callAlertsSourceName } from './callAlertsSource';
import { callArchiveSourceName } from './callArchiveSource';
import { reviewTextsSourceName } from './reviewTextsSource';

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

describe('the review texts on Vercel', () => {
	it('are knocked three times in the UK daytime, winter and summer', () => {
		expect(schedulesOf(reviewTextsSourceName)).toEqual(['10 10 * * *', '10 14 * * *', '10 17 * * *']);
	});
});
