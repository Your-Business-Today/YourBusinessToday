<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import CashflowWeeksTable from '$lib/components/books/CashflowWeeksTable.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';

	let { data } = $props();

	const { booksOrganisation, snapshot, snapshotsHref } = $derived(data);
	const { weeks, takenOn, openingBalance } = $derived(snapshot);
	const crumbs = $derived([{ label: 'Forecast against actual', href: snapshotsHref }]);
	const title = $derived(`Snapshot of ${formatBritishDate(takenOn)}`);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">
		From {formatPoundsAndPence(openingBalance)} at bank. The thirteen weeks as they stood when it was taken, never rewritten; proposed money is shown apart and left out.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title="Thirteen weeks as they stood" count={weeks.length}>
		<CashflowWeeksTable {weeks} />
	</DashboardPanel>
</div>
