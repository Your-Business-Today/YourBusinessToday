<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { DdbTranscriptSummary } from '$lib/data/ddb/ddbTranscript';
	import { transcriptAddress, wordsLabel } from './ddbTranscriptWords';

	let { transcripts }: { transcripts: DdbTranscriptSummary[] } = $props();

	const columns: RecordsColumn<DdbTranscriptSummary>[] = [
		{ key: 'title', label: 'Stream', sortValue: (transcript) => transcript.title },
		{ key: 'streamed', label: 'Streamed' },
		{ key: 'words', label: 'Words', isFigure: true, sortValue: (transcript) => transcript.wordCount },
		{ key: 'youTube', label: '' }
	];
</script>

<RecordsTable
	label="DDB transcripts"
	{columns}
	rows={transcripts}
	keyOf={(transcript) => transcript.videoId}
	hrefOf={transcriptAddress}
	emptyMessage="No transcript is kept yet. Add one to src/lib/server/ddb/transcripts."
	isCardsOnPhone
>
	{#snippet cells(transcript)}
		<RecordsCell kind="link" label="Stream" href={transcriptAddress(transcript)}>
			<span class="font-medium text-ink">{transcript.title}</span>
		</RecordsCell>
		<RecordsCell label="Streamed">{transcript.streamed}</RecordsCell>
		<RecordsCell kind="figure" label="Words">{wordsLabel(transcript.wordCount)}</RecordsCell>
		<RecordsCell kind="actions">
			<a href={transcript.url} target="_blank" rel="noopener noreferrer" class="whitespace-nowrap underline">Watch on YouTube</a>
		</RecordsCell>
	{/snippet}
</RecordsTable>
