<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import WeekEntriesTable from '$lib/components/books/WeekEntriesTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { describeWeekFigures } from '$lib/data/books/cashflow/weeks/describeCashflowWeek';

	let { data } = $props();

	const { booksOrganisation, week, rows, costCentreName, isCountingProposed, cashflowHref } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.cashflow, href: cashflowHref }]);
	const title = $derived(`Week of ${formatBritishDate(week.weekOf)}`);
	const summary = $derived(describeWeekFigures(week, isCountingProposed));
	const filteredTo = $derived(costCentreName === null ? 'The whole company' : `${costCentreName} alone`);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">{filteredTo}. {summary}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title="What lands this week" count={rows.length}>
		<WeekEntriesTable {rows} />
	</DashboardPanel>
</div>
