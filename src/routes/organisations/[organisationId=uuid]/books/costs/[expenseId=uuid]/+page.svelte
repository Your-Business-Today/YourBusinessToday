<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import CostAllocationsTable from '$lib/components/books/CostAllocationsTable.svelte';
	import MapCostForm from '$lib/components/books/MapCostForm.svelte';
	import DeleteCostPanel from '$lib/components/books/DeleteCostPanel.svelte';
	import BillCisPanel from '$lib/components/books/BillCisPanel.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { booksInvoicePathOf } from '$lib/data/books/page/booksPaths';

	let { data, form } = $props();

	const { booksOrganisation, mapping, invoices, costsHref, costsToMapHref, cis, supplierHref } = $derived(data);
	const { supplier, description, expenseDate, amount, allocated, unallocated, allocations } = $derived(mapping);
	const crumbs = $derived([{ label: framePageLabels.costs, href: costsHref }, { label: 'Costs to map', href: costsToMapHref }]);
	const title = $derived(`${supplier}: ${description}`);
	const pressMessage = $derived(form?.pressMessage);
	const invoiceHrefOf = (invoiceId: string) => booksInvoicePathOf(booksOrganisation.id, invoiceId);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">
		{formatPoundsAndPence(amount)} on {formatBritishDate(expenseDate)}: {formatPoundsAndPence(allocated)} mapped to invoices, {formatPoundsAndPence(unallocated)} not mapped.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Mapped to" count={allocations.length}>
		<CostAllocationsTable {allocations} {invoiceHrefOf} />
	</DashboardPanel>
	<DashboardPanel title="Map it">
		<MapCostForm {allocations} {invoices} />
	</DashboardPanel>
	{#if cis.isSubcontractor}
		<BillCisPanel {cis} {amount} {supplierHref} />
	{/if}
	<DeleteCostPanel {supplier} {expenseDate} />
</div>
