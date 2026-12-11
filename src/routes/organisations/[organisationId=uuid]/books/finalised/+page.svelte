<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { booksPathOf } from '$lib/data/books/page/booksPaths';

	let { data } = $props();

	const title = 'Finalised periods';
	const { booksOrganisation, periods } = $derived(data);
	const crumbs = $derived([{ label: 'Reports', href: booksPathOf(booksOrganisation.id) }]);
	const columns = [
		{ key: 'name', label: 'Period' },
		{ key: 'words', label: 'Finalised', isWideOnly: true }
	];
	const emptyMessage = 'No period has been finalised yet. A sitting director finalises one from the Reports page.';
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">Each period's profit and loss, balance sheet and trial balance, kept as they stood when it was finalised. They never change.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel count={periods.length}>
		<RecordsTable label={title} {columns} rows={periods} keyOf={(period) => period.id} {emptyMessage} isCardsOnPhone>
			{#snippet cells(period)}
				<RecordsCell kind="link" href={period.href} label="Period">{period.name}</RecordsCell>
				<RecordsCell label="Finalised" isWideOnly>{period.words}</RecordsCell>
			{/snippet}
		</RecordsTable>
	</DashboardPanel>
</div>
