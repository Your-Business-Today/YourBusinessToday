<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import BooksPeriodForm from '$lib/components/books/BooksPeriodForm.svelte';
	import MarginTable from '$lib/components/books/MarginTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { costsToMapPathOf } from '$lib/data/books/page/costMappingPaths';

	let { data } = $props();

	const title = framePageLabels.margins;
	const { booksOrganisation, start, end, totalWords, customers, costCentres, invoices } = $derived(data);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} {title}>
	{#snippet actions()}
		<BooksPeriodForm {start} {end} />
	{/snippet}
	<p class="text-sm text-ink-subtle">
		Invoices issued {formatBritishDate(start)} to {formatBritishDate(end)}: {totalWords}. Costs are those mapped to each invoice;
		<a href={costsToMapPathOf(booksOrganisation.id)} class="underline">a cost not mapped</a> counts nowhere. Least profitable first.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title="By customer" count={customers.length}>
		<MarginTable rows={customers} label="Margin by customer" nameLabel="Customer" />
	</DashboardPanel>
	<DashboardPanel title="By cost centre" count={costCentres.length}>
		<MarginTable rows={costCentres} label="Margin by cost centre" nameLabel="Cost centre" />
	</DashboardPanel>
	<DashboardPanel title="By invoice" count={invoices.length}>
		<MarginTable rows={invoices} label="Margin by invoice" nameLabel="Invoice" />
	</DashboardPanel>
</div>
