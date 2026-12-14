<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { companyOf, portalEmailOf, workerStatusOf, type ArchivedWorker } from '$lib/legacyArchives/jbb/labour/archivedWorker';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { workers }: { workers: ArchivedWorker[] } = $props();

	const columns: RecordsColumn<ArchivedWorker>[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'email', label: 'Portal email', isWideOnly: true },
		{ key: 'company', label: 'Subcontractor', isWideOnly: true },
		{ key: 'hourly', label: 'Hourly £', isFigure: true },
		{ key: 'day', label: 'Day £ (8h)', isFigure: true, isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
</script>

<RecordsTable label="Workers" {columns} rows={workers} keyOf={(worker) => worker.workerId} emptyMessage="No workers yet.">
	{#snippet cells(worker)}
		<RecordsCell label="Name">
			<span class="inline-flex flex-wrap items-center gap-2">{worker.name}{#if worker.isRetired}<span class="text-xs text-ink-subtle">Retired</span>{/if}</span>
		</RecordsCell>
		<RecordsCell label="Portal email" isWideOnly>{portalEmailOf(worker)}</RecordsCell>
		<RecordsCell label="Subcontractor" isWideOnly>
			{#if worker.isSoleTrader}<Badge label="Sole trader" tone="neutral" />{/if}
			{#if !worker.isSoleTrader}{companyOf(worker)}{/if}
		</RecordsCell>
		<RecordsCell kind="figure" label="Hourly £">{worker.hourlyRate}</RecordsCell>
		<RecordsCell kind="figure" label="Day £ (8h)" isWideOnly>{worker.dayRate}</RecordsCell>
		<RecordsCell label="Status"><Badge label={workerStatusOf(worker)} tone={worker.isActive ? 'positive' : 'neutral'} /></RecordsCell>
	{/snippet}
</RecordsTable>
