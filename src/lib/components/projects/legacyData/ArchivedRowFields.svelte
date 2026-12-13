<script lang="ts">
	import type { ArchiveRow, ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';

	let { table, row }: { table: ArchiveTable; row: ArchiveRow } = $props();
</script>

<dl class="flex flex-col divide-y divide-line">
	{#each table.columns as column (column.name)}
		<div class="flex flex-col gap-1 px-6 py-3 sm:flex-row sm:gap-6">
			<dt class="shrink-0 text-sm font-semibold text-ink-subtle sm:w-56">{column.name}</dt>
			<dd class="min-w-0 text-sm break-words whitespace-pre-wrap text-ink">{row.fields[column.name] ?? ''}</dd>
		</div>
	{/each}
</dl>
