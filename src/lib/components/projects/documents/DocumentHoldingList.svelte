<script lang="ts">
	import ReachableDocumentRow from './ReachableDocumentRow.svelte';
	import { documentsHrefOf } from '$lib/projectDocuments/documentOwner';
	import type { DocumentHolding } from '$lib/projectDocuments/reachableDocuments';

	let { holding }: { holding: DocumentHolding } = $props();
</script>

<section class="flex flex-col gap-3">
	<h3 class="font-display text-xl font-medium text-chalk">
		<a href={documentsHrefOf(holding.owner)} class="hover:text-go">{holding.ownerName}</a>
	</h3>
	<ul class="flex flex-col divide-y divide-hairline border border-hairline bg-carriage">
		{#each holding.documents as document (document.id)}
			<ReachableDocumentRow {document} />
		{/each}
	</ul>
</section>
