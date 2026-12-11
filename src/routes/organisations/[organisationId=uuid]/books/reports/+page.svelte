<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import BooksPeriodForm from '$lib/components/books/BooksPeriodForm.svelte';
	import ReportListTable from '$lib/components/books/ReportListTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { finalisedPeriodsPathOf } from '$lib/data/books/page/finalisedPeriodPaths';

	let { data } = $props();

	const title = framePageLabels.everyReport;
	const { booksOrganisation, asked, period, reports, refusal } = $derived(data);
	const formStart = $derived(asked.periodStart ?? period?.start ?? '');
	const formEnd = $derived(asked.periodEnd ?? period?.end ?? '');
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} {title}>
	{#snippet actions()}
		<BooksPeriodForm start={formStart} end={formEnd} />
	{/snippet}
	<p class="text-sm text-ink-subtle">
		{#if period}
			Every report of {booksOrganisation.name}'s books for {formatBritishDate(period.start)} to {formatBritishDate(period.end)}, to open or download as a spreadsheet.
		{/if}
		The statements of a period a director has finalised are kept under <a href={finalisedPeriodsPathOf(booksOrganisation.id)} class="underline">Finalised periods</a>.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel errorMessage={refusal ?? ''}>
		<ReportListTable {reports} />
	</DashboardPanel>
</div>
