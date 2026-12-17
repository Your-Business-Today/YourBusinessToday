/** One Juno live stream as DDB lists it: which video, what it was called, when it streamed and how many words were said. */
export type DdbTranscriptSummary = {
	videoId: string;
	title: string;
	streamed: string;
	url: string;
	wordCount: number;
};

/** One Juno live stream with everything said in it, a timestamped line at a time. */
export type DdbTranscript = DdbTranscriptSummary & { text: string };

/** A YouTube video id: eleven letters, digits, dashes or underscores. */
export const ddbVideoIdPattern = /^[A-Za-z0-9_-]{11}$/;

const frontMatterPattern = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const frontMatterLinePattern = /^(\w+):\s*(.*)$/;
const surroundingQuotesPattern = /^(["'])(.*)\1$/;
const timestampPattern = /\[\d+(?::\d+)+\]/g;
const requiredFields = ['videoId', 'title', 'streamed', 'url'] as const;
const markdownExtension = '.md';

/** The transcript a file holds, or an error naming the file and what its front matter is missing. */
export function parseDdbTranscript(markdown: string, fileName: string): DdbTranscript {
	const parts = frontMatterPattern.exec(markdown);
	if (parts === null) throw new Error(`${fileName} has no front matter between two --- lines.`);
	const [, frontMatter, body] = parts;
	const fields = frontMatterFieldsOf(frontMatter);
	const missingFields = requiredFields.filter((field) => (fields[field] ?? '') === '');
	const missingNames = missingFields.join(', ');
	if (missingFields.length > 0) throw new Error(`${fileName} gives no ${missingNames} in its front matter.`);
	const { videoId, title, streamed, url } = fields;
	const expectedFileName = `${videoId}${markdownExtension}`;
	if (fileName !== expectedFileName) throw new Error(`${fileName} holds video ${videoId}, so it is named ${expectedFileName}.`);
	if (!ddbVideoIdPattern.test(videoId)) throw new Error(`${fileName} gives ${videoId}, which is not a YouTube video id.`);
	const text = body.trim();
	return { videoId, title, streamed, url, wordCount: wordCountOf(text), text };
}

/** The transcript without its text, as a list shows it. */
export function summaryOf(transcript: DdbTranscript): DdbTranscriptSummary {
	const { videoId, title, streamed, url, wordCount } = transcript;
	return { videoId, title, streamed, url, wordCount };
}

function frontMatterFieldsOf(frontMatter: string): Record<string, string> {
	const lines = frontMatter.split(/\r?\n/);
	const matches = lines.map((line) => frontMatterLinePattern.exec(line)).filter((match) => match !== null);
	return Object.fromEntries(matches.map(([, field, value]) => [field, withoutSurroundingQuotes(value.trim())]));
}

function withoutSurroundingQuotes(value: string): string {
	const quoted = surroundingQuotesPattern.exec(value);
	if (quoted === null) return value;
	return quoted[2];
}

function wordCountOf(text: string): number {
	const spokenWords = text.replace(timestampPattern, ' ').split(/\s+/);
	return spokenWords.filter((word) => word !== '').length;
}
