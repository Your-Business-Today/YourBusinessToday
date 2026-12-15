<script lang="ts">
	import type { PurchaseOrderView } from '$lib/legacyArchives/jbb/workOrders/purchaseOrderView';

	let { purchaseOrder }: { purchaseOrder: PurchaseOrderView } = $props();

	const { isDraft, createdOn, releasedOn, reference } = $derived(purchaseOrder);
	const company = ['Jewel Bespoke Build Ltd', 'Argent House', '175 Hook Rise South', 'Surbiton', 'Greater London', 'KT6 7LD', 'Phone: 0208 109 1014'];
</script>

{#if isDraft}
	<p class="text-center text-sm font-semibold tracking-wide text-negative">DRAFT</p>
{/if}
<header class="flex flex-col justify-between gap-4 sm:flex-row">
	<address class="text-sm not-italic text-ink-muted">
		{#each company as line, index (line)}<span class={index === 0 ? 'block font-semibold text-ink' : 'block'}>{line}</span>{/each}
	</address>
	<div class="flex flex-col gap-1 text-sm sm:text-right">
		<h2 class="font-display text-xl font-semibold text-ink">Purchase Order</h2>
		<span><span class="text-ink-subtle">Date Created:</span> {createdOn || '—'}</span>
		<span><span class="text-ink-subtle">Date Released:</span> {releasedOn || '—'}</span>
		<span><span class="text-ink-subtle">Purchase Order #:</span> <span class="font-mono">{reference}</span></span>
	</div>
</header>
