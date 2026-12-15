<script lang="ts">
	import type { PurchaseOrderView } from '$lib/legacyArchives/jbb/workOrders/purchaseOrderView';

	let { purchaseOrder }: { purchaseOrder: PurchaseOrderView } = $props();

	const { approval, acceptance } = $derived(purchaseOrder);
	const signatures = $derived([approval, acceptance]);
</script>

<p class="text-sm text-ink-muted">
	A signature of Approval or Electronic Acceptance is required before this purchase order is effective. This purchase order then becomes part of the
	existing contract and is binding and subject to our terms and conditions detailed in our Work Orders.
</p>
<div class="grid gap-4 sm:grid-cols-2">
	{#each signatures as signature (signature.caption)}
		<section class="flex flex-col gap-1 border border-line p-4 text-sm">
			<span class="min-h-6 font-display text-lg text-ink">{signature.name}</span>
			<span class="text-ink-subtle">{signature.caption}</span>
			{#if signature.isSigned}<span class="text-ink-muted">{signature.signedAt}</span>{/if}
		</section>
	{/each}
</div>
