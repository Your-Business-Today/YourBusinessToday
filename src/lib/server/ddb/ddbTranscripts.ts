import { parseDdbTranscript, summaryOf, type DdbTranscript, type DdbTranscriptSummary } from '$lib/data/ddb/ddbTranscript';

const markdownByPath: Record<string, string> = import.meta.glob('./transcripts/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

const transcriptsFolder = './transcripts/';

const everyTranscript: DdbTranscript[] = Object.entries(markdownByPath)
	.map(([path, markdown]) => parseDdbTranscript(markdown, path.slice(transcriptsFolder.length)))
	.sort((first, second) => first.title.localeCompare(second.title));

/** Every Juno live stream DDB holds a transcript of, by title, without their text. */
export function listDdbTranscripts(): DdbTranscriptSummary[] {
	return everyTranscript.map(summaryOf);
}

export function findDdbTranscript(videoId: string): DdbTranscript | null {
	return everyTranscript.find((transcript) => transcript.videoId === videoId) ?? null;
}
