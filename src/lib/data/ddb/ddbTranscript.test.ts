import { describe, expect, it } from 'vitest';
import { parseDdbTranscript, summaryOf } from './ddbTranscript';

const frontMatter = [
	'---',
	'videoId: abcDEF12_-3',
	'title: "Deploy: a made-up stream"',
	'streamed: Streamed live on 1 Jan 2025',
	'url: https://www.youtube.com/watch?v=abcDEF12_-3',
	'---'
].join('\n');
const spoken = '[0:00] Welcome in, everybody.\n[1:02:03] Keep it  small.';
const fileName = 'abcDEF12_-3.md';

describe('parseDdbTranscript', () => {
	it('reads the front matter, unquoting a title, and keeps the text that follows it', () => {
		const transcript = parseDdbTranscript(`${frontMatter}\n${spoken}\n`, fileName);
		expect(transcript).toEqual({
			videoId: 'abcDEF12_-3',
			title: 'Deploy: a made-up stream',
			streamed: 'Streamed live on 1 Jan 2025',
			url: 'https://www.youtube.com/watch?v=abcDEF12_-3',
			wordCount: 6,
			text: spoken
		});
	});

	it('counts the words said, never the timestamps', () => {
		expect(parseDdbTranscript(`${frontMatter}\n[0:00]\n[0:05]`, fileName).wordCount).toBe(0);
	});

	it('refuses a file with no front matter, a field left out, or a name that is not its video id', () => {
		expect(() => parseDdbTranscript(spoken, fileName)).toThrow(`${fileName} has no front matter`);
		const withoutTitle = frontMatter.replace(/title: .*\n/, '');
		expect(() => parseDdbTranscript(`${withoutTitle}\n${spoken}`, fileName)).toThrow('gives no title');
		expect(() => parseDdbTranscript(`${frontMatter}\n${spoken}`, 'another.md')).toThrow('so it is named abcDEF12_-3.md');
	});

	it('refuses a video id that is not a YouTube one', () => {
		const shortId = frontMatter.replace('videoId: abcDEF12_-3', 'videoId: short');
		expect(() => parseDdbTranscript(`${shortId}\n${spoken}`, 'short.md')).toThrow('not a YouTube video id');
	});
});

describe('summaryOf', () => {
	it('leaves the text out', () => {
		const summary = summaryOf(parseDdbTranscript(`${frontMatter}\n${spoken}`, fileName));
		expect(summary).not.toHaveProperty('text');
		expect(summary.wordCount).toBe(6);
	});
});
