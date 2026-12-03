<script lang="ts">
	import DocumentHoldingList from './DocumentHoldingList.svelte';
	import { documentsHrefOf } from '$lib/projectDocuments/documentOwner';
	import type { DocumentHolding } from '$lib/projectDocuments/reachableDocuments';

	let { holdings }: { holdings: DocumentHolding[] } = $props();
</script>

{#if holdings.length > 0}
	<section class="flex flex-col gap-6">
		<div class="flex flex-col gap-1">
			<h2 class="font-display text-2xl font-semibold text-chalk">Everywhere else you can reach</h2>
			<p class="text-sm text-chalk-muted">The documents of every other organisation and project you are on. Change one on its own Documents page.</p>
		</div>
		{#each holdings as holding (documentsHrefOf(holding.owner))}
			<DocumentHoldingList {holding} />
		{/each}
	</section>
{/if}
