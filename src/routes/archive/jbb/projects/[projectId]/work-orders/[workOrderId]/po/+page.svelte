<script lang="ts">
	import PurchaseOrderLetterhead from '$lib/components/legacyArchive/jbbWorkOrders/PurchaseOrderLetterhead.svelte';
	import PurchaseOrderLines from '$lib/components/legacyArchive/jbbWorkOrders/PurchaseOrderLines.svelte';
	import PurchaseOrderParties from '$lib/components/legacyArchive/jbbWorkOrders/PurchaseOrderParties.svelte';
	import PurchaseOrderScope from '$lib/components/legacyArchive/jbbWorkOrders/PurchaseOrderScope.svelte';
	import PurchaseOrderSignatures from '$lib/components/legacyArchive/jbbWorkOrders/PurchaseOrderSignatures.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workOrdersHrefOf } from '$lib/legacyArchives/jbb/workOrders/workOrderLinks';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, purchaseOrder } = $derived(data);
</script>

<svelte:head>
	<title>{purchaseOrder.reference} purchase order — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={workOrdersHrefOf(project.projectId)} class="text-sm text-ink-subtle hover:text-ink">← Work orders</a>
	<PageTitle size="compact">{project.name}: purchase order {purchaseOrder.reference}</PageTitle>
	<article class="flex flex-col gap-6 border border-line bg-surface p-4 md:p-8">
		<PurchaseOrderLetterhead {purchaseOrder} />
		<PurchaseOrderParties {purchaseOrder} />
		<PurchaseOrderScope {purchaseOrder} />
		<PurchaseOrderLines {purchaseOrder} />
		<PurchaseOrderSignatures {purchaseOrder} />
	</article>
</div>
