<script lang="ts">
	import type { DocumentParty } from '$lib/data/books/invoiceDocument';
	import InvoiceDocumentFacts from './InvoiceDocumentFacts.svelte';

	let { heading, party }: { heading: string; party: DocumentParty } = $props();
</script>

<section class="flex flex-col gap-2">
	<h3 class="font-display text-xs text-ink-faint">{heading}</h3>
	<p class="font-display text-lg font-semibold text-ink">{party.name}</p>
	{#if party.address !== ''}
		<p class="text-sm whitespace-pre-line text-ink-muted">{party.address}</p>
	{/if}
	{#if party.email !== ''}
		<p class="text-sm text-ink-muted">{party.email}</p>
	{/if}
	<InvoiceDocumentFacts facts={party.facts} />
</section>
