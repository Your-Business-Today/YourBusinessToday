import type { DdbTranscriptSummary } from '$lib/data/ddb/ddbTranscript';

const britishLocale = 'en-GB';

export function transcriptAddress(transcript: DdbTranscriptSummary): string {
	return `/admin/ddb/${transcript.videoId}`;
}

export function wordsLabel(wordCount: number): string {
	return `${wordCount.toLocaleString(britishLocale)} words`;
}
