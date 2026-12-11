<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import BooksPeriodForm from '$lib/components/books/BooksPeriodForm.svelte';
	import StatementTable from '$lib/components/books/StatementTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { booksOrganisation, asked, period, statement, refusal, reportsHref, downloadHref } = $derived(data);
	const title = $derived(statement?.title ?? framePageLabels.everyReport);
	const crumbs = $derived([{ label: framePageLabels.everyReport, href: reportsHref }]);
	const formStart = $derived(asked.periodStart ?? period?.start ?? '');
	const formEnd = $derived(asked.periodEnd ?? period?.end ?? '');
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	{#snippet actions()}
		<BooksPeriodForm start={formStart} end={formEnd} />
	{/snippet}
	<p class="text-sm text-ink-subtle">
		{statement?.caption}
		{#if statement}<a href={downloadHref} class="underline" download>Download CSV</a>{/if}
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel errorMessage={refusal ?? ''}>
		{#if statement}
			<div class="overflow-x-auto">
				<StatementTable {statement} />
			</div>
		{/if}
	</DashboardPanel>
</div>
