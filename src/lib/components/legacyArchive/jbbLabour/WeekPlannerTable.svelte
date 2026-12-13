<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { daysOf, wholePoundsOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import { weekdayHeadingOf } from '$lib/legacyArchives/jbb/labour/weekPlanDays';
	import { actualShownOf, type PlanWorker } from '$lib/legacyArchives/jbb/labour/weekPlan';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { workers, weekdays }: { workers: PlanWorker[]; weekdays: string[] } = $props();

	const columns: RecordsColumn<PlanWorker>[] = $derived([
		{ key: 'name', label: 'Name' },
		{ key: 'rate', label: 'Rate', isFigure: true, isWideOnly: true },
		...weekdays.map((weekday) => ({ key: weekday, label: weekdayHeadingOf(weekday), isWideOnly: true })),
		{ key: 'planned', label: 'Planned', isFigure: true },
		{ key: 'forecast', label: 'Forecast', isFigure: true, isWideOnly: true },
		{ key: 'actual', label: 'Actual', isFigure: true }
	]);
</script>

<RecordsTable label="Who is in" {columns} rows={workers} keyOf={(worker) => worker.workerId} emptyMessage="No active workers that week.">
	{#snippet cells(worker)}
		<RecordsCell label="Name">
			{worker.name}
			<span class="mt-1 flex flex-wrap gap-1 md:hidden">{#each worker.days as day (day.day)}<Badge label={day.label} tone={day.tone} />{/each}</span>
		</RecordsCell>
		<RecordsCell kind="figure" label="Rate" isWideOnly>{wholePoundsOf(worker.dayRate)}</RecordsCell>
		{#each worker.days as day (day.day)}
			<RecordsCell label={weekdayHeadingOf(day.day)} isWideOnly><Badge label={day.label} tone={day.tone} /></RecordsCell>
		{/each}
		<RecordsCell kind="figure" label="Planned">{daysOf(worker.plannedDays)}</RecordsCell>
		<RecordsCell kind="figure" label="Forecast" isWideOnly>{wholePoundsOf(worker.plannedCost)}</RecordsCell>
		<RecordsCell kind="figure" label="Actual">{actualShownOf(worker)}</RecordsCell>
	{/snippet}
</RecordsTable>
