import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { callArchiveSourceName } from './callArchiveSource';

type Knock = { path: string; schedule: string };

const knocks = (JSON.parse(readFileSync('vercel.json', 'utf8')) as { crons: Knock[] }).crons;

describe('the call archive on Vercel', () => {
	it('is knocked every morning, so each call is read many days before the voice agent lets it go', () => {
		const archiveKnocks = knocks.filter((knock) => knock.path === `/api/watch/${callArchiveSourceName}`).map((knock) => knock.schedule);
		expect(archiveKnocks).toEqual(['47 5 * * *']);
	});
});
