<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { daysOf, wholePoundsOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import type { OverviewWorker } from '$lib/legacyArchives/jbb/labour/overviewWorkers';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { workers }: { workers: OverviewWorker[] } = $props();

	const columns: RecordsColumn<OverviewWorker>[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'rate', label: 'Day rate', isFigure: true, isWideOnly: true },
		{ key: 'contracted', label: 'Contracted', isFigure: true, isWideOnly: true },
		{ key: 'worked', label: 'Worked', isFigure: true },
		{ key: 'off', label: 'Off', isFigure: true, isWideOnly: true },
		{ key: 'projected', label: 'Projected', isFigure: true }
	];
</script>

<RecordsTable label="Labour by worker" {columns} rows={workers} keyOf={(worker) => worker.workerId} emptyMessage="No active workers that month.">
	{#snippet cells(worker)}
		<RecordsCell label="Name">{worker.name}</RecordsCell>
		<RecordsCell kind="figure" label="Day rate" isWideOnly>{wholePoundsOf(worker.dayRate)}</RecordsCell>
		<RecordsCell kind="figure" label="Contracted" isWideOnly>{daysOf(worker.contractedDays)}</RecordsCell>
		<RecordsCell kind="figure" label="Worked">{daysOf(worker.workedDays)}</RecordsCell>
		<RecordsCell kind="figure" label="Off" isWideOnly>{daysOf(worker.daysOff)}</RecordsCell>
		<RecordsCell kind="figure" label="Projected">{wholePoundsOf(worker.projectedCost)}</RecordsCell>
	{/snippet}
</RecordsTable>
