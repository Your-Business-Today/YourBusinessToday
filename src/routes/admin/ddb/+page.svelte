<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import DdbTranscriptsTable from '$lib/components/admin/ddb/DdbTranscriptsTable.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>DDB transcripts — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/admin" class="inline-flex items-center gap-1 font-display text-xs text-ink-subtle transition hover:text-ink">
			<LineIcon kind="arrowLeft" class="h-4 w-4 shrink-0" />Admin
		</a>
		<PageTitle>DDB transcripts</PageTitle>
		<p class="text-ink-muted">
			What was said in each Juno live stream, kept so DDB's review of a repository reflects what its developer cares about
			and why. A Claude reads the same transcripts through the connector.
		</p>
	</div>
	<DdbTranscriptsTable transcripts={data.transcripts} />
</div>
