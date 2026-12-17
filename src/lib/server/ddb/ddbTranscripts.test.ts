import { describe, expect, it } from 'vitest';
import { findDdbTranscript, listDdbTranscripts } from './ddbTranscripts';

describe('the DDB transcripts kept in the repository', () => {
	it('each read as a transcript, by title, with words in it', () => {
		const transcripts = listDdbTranscripts();
		const titles = transcripts.map(({ title }) => title);
		expect(transcripts.length).toBeGreaterThan(0);
		expect(titles).toEqual([...titles].sort((first, second) => first.localeCompare(second)));
		expect(transcripts.filter(({ wordCount }) => wordCount === 0)).toEqual([]);
	});

	it('are each found by their video id, with their text', () => {
		const [first] = listDdbTranscripts();
		const found = findDdbTranscript(first.videoId);
		expect(found?.title).toBe(first.title);
		expect(found?.text).toMatch(/^\[\d/);
	});

	it('find nothing for a video DDB holds no transcript of', () => {
		expect(findDdbTranscript('noSuchVideo')).toBeNull();
	});
});
