<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import BillsMissingFromStatementTable from '$lib/components/books/BillsMissingFromStatementTable.svelte';
	import StatementBalancesPanel from '$lib/components/books/StatementBalancesPanel.svelte';
	import StatementLinesTable from '$lib/components/books/StatementLinesTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';

	let { data, form } = $props();

	const { booksOrganisation, statement, supplier, reconciliation, supplierHref } = $derived(data);
	const bills = $derived(supplier.bills);
	const crumbs = $derived([{ label: supplier.name, href: supplierHref }]);
	const title = $derived(`Statement as at ${formatBritishDate(statement.statementOn)}`);
	const pressMessage = $derived(form?.pressMessage);
	const suppliersLabel = framePageLabels.suppliers;
</script>

<svelte:head>
	<title>{title} — {supplier.name} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">
		{supplier.name}'s statement set against the bills in {booksOrganisation.name}'s books ({suppliersLabel}). Match a line to a bill, or
		allocate a credit to one, here or through the connector.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<StatementBalancesPanel {reconciliation} />
	<DashboardPanel title="On the statement, no bill in the books">
		<StatementLinesTable label="On the statement, no bill in the books" lines={reconciliation.missingFromBooks} {bills} />
	</DashboardPanel>
	<DashboardPanel title="Owed in the books, not on the statement">
		<BillsMissingFromStatementTable bills={reconciliation.missingFromStatement} />
	</DashboardPanel>
	<DashboardPanel title="Credits not yet allocated">
		<StatementLinesTable label="Credits not yet allocated" lines={reconciliation.unallocatedCredits} {bills} />
	</DashboardPanel>
	<DashboardPanel title="Every line">
		<StatementLinesTable label="Every line" lines={statement.lines} {bills} />
	</DashboardPanel>
</div>
