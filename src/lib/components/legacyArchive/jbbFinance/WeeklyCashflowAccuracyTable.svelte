<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { accuracyWeekLabelOf, missToneOf, pendingAmountOf } from '$lib/legacyArchives/jbb/finance/weeklyCashflowAccuracyCells';
	import { cellAmountOf, signedAmountOf } from '$lib/legacyArchives/jbb/finance/weeklyCashflowFigures';
	import type { AccuracyWeek } from '$lib/legacyArchives/jbb/finance/weeklyCashflowAccuracy';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { weeks }: { weeks: AccuracyWeek[] } = $props();

	const columns: RecordsColumn<AccuracyWeek>[] = [
		{ key: 'week', label: 'Week' },
		{ key: 'forecastIn', label: 'Forecast in', isFigure: true },
		{ key: 'forecastOut', label: 'Forecast out', isFigure: true },
		{ key: 'forecastNet', label: 'Forecast net', isFigure: true },
		{ key: 'actualNet', label: 'Actual net', isFigure: true },
		{ key: 'forecastClosing', label: 'Forecast closing', isFigure: true },
		{ key: 'actualClosing', label: 'Actual closing', isFigure: true },
		{ key: 'miss', label: 'Miss', isFigure: true }
	];
</script>

<RecordsTable label="Forecast against the bank" {columns} rows={weeks} keyOf={(week) => week.weekStart} isDense emptyMessage="No weeks to compare.">
	{#snippet cells(week)}
		<RecordsCell label="Week">{accuracyWeekLabelOf(week)}</RecordsCell>
		<RecordsCell kind="figure" label="Forecast in">{cellAmountOf(week.forecastIn)}</RecordsCell>
		<RecordsCell kind="figure" label="Forecast out">{cellAmountOf(week.forecastOut)}</RecordsCell>
		<RecordsCell kind="figure" label="Forecast net">{signedAmountOf(week.forecastNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Actual net">{pendingAmountOf(week.actualNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Forecast closing">{pendingAmountOf(week.forecastClosing)}</RecordsCell>
		<RecordsCell kind="figure" label="Actual closing">{pendingAmountOf(week.actualClosing)}</RecordsCell>
		<RecordsCell kind="figure" label="Miss" tone={missToneOf(week)}><strong>{pendingAmountOf(week.variance)}</strong></RecordsCell>
	{/snippet}
</RecordsTable>
