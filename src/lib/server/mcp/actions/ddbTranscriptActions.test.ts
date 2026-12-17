import '$lib/server/testing/supabaseEnvironmentMocks';
import { describe, expect, it, vi } from 'vitest';
import { ddbTranscriptActions } from './ddbTranscriptActions';
import { isForAudience } from '../actionAudience';
import type { AccountStanding } from '../resolveAccountStanding';
import type { McpCaller } from '../resolveMcpCaller';

const madeUpTranscript = {
	videoId: 'madeUpDdb01',
	title: 'A Made-Up Stream',
	streamed: 'Streamed live on 1 Jan 2025',
	url: 'https://www.youtube.com/watch?v=madeUpDdb01',
	wordCount: 4,
	text: '[0:00] Keep it small.'
};
const { videoId, title, streamed, url, wordCount } = madeUpTranscript;
const summary = { videoId, title, streamed, url, wordCount };

vi.mock('$lib/server/ddb/ddbTranscripts', () => ({
	listDdbTranscripts: () => [summary],
	findDdbTranscript: (asked: string) => (asked === videoId ? madeUpTranscript : null)
}));

const administrator = { accountId: 'james', isAdmin: true, isStaff: true, supabase: {} } as unknown as McpCaller;
const staffMember = { isAdmin: false, isStaff: true } as AccountStanding;

function run(name: string, input: Record<string, unknown>) {
	const action = ddbTranscriptActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(administrator, input);
}

describe('the DDB transcript reads', () => {
	it('are offered to an administrator only, as the DDB page is', () => {
		expect(ddbTranscriptActions.filter((action) => isForAudience(action, administrator))).toHaveLength(2);
		expect(ddbTranscriptActions.filter((action) => isForAudience(action, staffMember))).toEqual([]);
	});

	it('list every transcript without its text', async () => {
		expect(await run('list_ddb_transcripts', {})).toEqual({ data: { transcripts: [summary] } });
	});

	it('read a whole transcript with its length, and say there is nothing after it', async () => {
		const answer = await run('get_ddb_transcript', { videoId });
		expect(answer).toEqual({ data: { ...summary, offset: 0, text: madeUpTranscript.text, nextOffset: null, totalLength: 21 } });
	});

	it('read a transcript a part at a time, naming where the next part starts', async () => {
		const answer = await run('get_ddb_transcript', { videoId, offset: 7, length: 4 });
		expect(answer).toMatchObject({ data: { offset: 7, text: 'Keep', nextOffset: 11, totalLength: 21 } });
	});

	it('refuse a video id that is not one, or a transcript DDB does not hold', async () => {
		expect(await run('get_ddb_transcript', { videoId: 'short' })).toContain('eleven-character YouTube video id');
		expect(await run('get_ddb_transcript', { videoId: 'noSuchVideo' })).toContain('DDB holds no transcript of video noSuchVideo');
	});

	it('refuse an offset or a length that is not a whole number in range, rather than reading something else', async () => {
		expect(await run('get_ddb_transcript', { videoId, offset: -1 })).toContain('offset is a whole number');
		expect(await run('get_ddb_transcript', { videoId, offset: 21 })).toContain('offset 21 is past its end');
		expect(await run('get_ddb_transcript', { videoId, length: 0 })).toContain('length is a whole number');
		expect(await run('get_ddb_transcript', { videoId, length: 80_001 })).toContain('length is a whole number');
	});
});
