<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { wordsLabel } from '$lib/components/admin/ddb/ddbTranscriptWords';

	let { data } = $props();

	const { transcript } = $derived(data);
</script>

<svelte:head>
	<title>{transcript.title} — DDB — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/admin/ddb" class="inline-flex items-center gap-1 font-display text-xs text-ink-subtle transition hover:text-ink">
			<LineIcon kind="arrowLeft" class="h-4 w-4 shrink-0" />DDB transcripts
		</a>
		<PageTitle>{transcript.title}</PageTitle>
		<p class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-subtle">
			<span>{transcript.streamed}</span>
			<span>{wordsLabel(transcript.wordCount)}</span>
			<a href={transcript.url} target="_blank" rel="noopener noreferrer" class="underline transition hover:text-ink">Watch on YouTube</a>
		</p>
	</div>
	<p class="whitespace-pre-line text-ink-muted">{transcript.text}</p>
</div>
