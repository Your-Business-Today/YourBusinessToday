<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import ReachableDocumentRow from './ReachableDocumentRow.svelte';
	import { documentsHrefOf } from '$lib/projectDocuments/documentOwner';
	import type { DocumentHolding } from '$lib/projectDocuments/reachableDocuments';

	let { holding }: { holding: DocumentHolding } = $props();
</script>

<section class="flex flex-col gap-3">
	<h3 class="font-display text-xl font-medium text-ink">
		<a href={documentsHrefOf(holding.owner)} class="hover:text-action">{holding.ownerName}</a>
	</h3>
	<ul class="flex flex-col divide-y divide-line border border-line bg-surface">
		{#each holding.documents as document (document.id)}
			<ReachableDocumentRow {document} />
		{:else}
			<li><EmptyState message="No documents here yet." /></li>
		{/each}
	</ul>
</section>
