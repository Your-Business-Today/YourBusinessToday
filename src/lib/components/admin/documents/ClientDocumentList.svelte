<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import type { ClientDocumentEntry } from '$lib/data/clientDocumentCatalogue';
	import ClientDocumentRow from './ClientDocumentRow.svelte';

	let {
		heading,
		description,
		entries
	}: { heading: string; description: string; entries: ClientDocumentEntry[] } = $props();
</script>

<section class="flex flex-col gap-3">
	<div class="flex flex-col gap-1">
		<h2 class="font-display text-xl font-medium">{heading}</h2>
		<p class="text-sm text-ink-subtle">{description}</p>
	</div>
	<ul class="flex flex-col divide-y divide-line rounded-md border border-line">
		{#each entries as entry (entry.slug)}
			<ClientDocumentRow {entry} />
		{:else}
			<li><EmptyState message="No client documents yet." /></li>
		{/each}
	</ul>
</section>
