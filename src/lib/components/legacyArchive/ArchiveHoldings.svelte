<script lang="ts">
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { LegacyArchive } from '$lib/server/legacyArchives/legacyArchiveRecord';
	import type { ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';

	let { archive, tables }: { archive: LegacyArchive; tables: ArchiveTable[] } = $props();

	const declaredRowCount = $derived(tables.reduce((sum, table) => sum + table.declaredRowCount, 0));
	const loadedRowCount = $derived(tables.reduce((sum, table) => sum + table.loadedRowCount, 0));
	const standing = $derived(archive.completedAt !== null ? 'Complete: everything the export declared has arrived' : 'Still arriving from the export');
	const counted = (count: number) => count.toLocaleString('en-GB');
</script>

<dl class="grid grid-cols-1 gap-x-6 gap-y-3 px-6 py-4 text-sm sm:grid-cols-2">
	<div><dt class="text-ink-subtle">Exported</dt><dd class="text-ink">{formatBritishDate(archive.exportBuiltAt)}</dd></div>
	<div><dt class="text-ink-subtle">The archive</dt><dd class="text-ink">{standing}</dd></div>
	<div><dt class="text-ink-subtle">Tables</dt><dd class="text-ink">{counted(tables.length)}</dd></div>
	<div><dt class="text-ink-subtle">Rows loaded</dt><dd class="text-ink">{counted(loadedRowCount)} of {counted(declaredRowCount)}</dd></div>
</dl>
