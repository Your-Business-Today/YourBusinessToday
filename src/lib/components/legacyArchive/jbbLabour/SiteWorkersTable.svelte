<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { SiteWorker } from '$lib/legacyArchives/jbb/labour/siteWorkers';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { siteWorkers }: { siteWorkers: SiteWorker[] } = $props();

	const columns: RecordsColumn<SiteWorker>[] = [{ key: 'name', label: 'Worker' }];
</script>

<RecordsTable label="Workers on this site" {columns} rows={siteWorkers} keyOf={(worker) => worker.workerId} emptyMessage="No active workers yet.">
	{#snippet cells(worker)}
		<RecordsCell label="Worker">
			<span class="inline-flex flex-wrap items-center gap-2">{worker.name}{#if worker.isTakenOff}<Badge label="Taken off" tone="neutral" />{/if}</span>
		</RecordsCell>
	{/snippet}
</RecordsTable>
