<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { LegacyArchiveRowLimits } from '$lib/legacyArchives/legacyArchiveLimits';
	import { primaryButtonClasses, quietButtonClasses } from '$lib/components/site/formStyles';
	import { sortDirections, type ArchiveRowsQuery } from '$lib/legacyArchives/archiveRowsQuery';
	import type { ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';

	let { table, query, tableHref }: { table: ArchiveTable; query: ArchiveRowsQuery; tableHref: string } = $props();

	const isNarrowed = $derived(query.search !== '' || query.sortColumn !== null);
</script>

<form method="GET" class="flex flex-wrap items-end gap-3">
	<FormField label="Search the whole table" class="min-w-0 grow">
		<input type="search" name="search" value={query.search} maxlength={LegacyArchiveRowLimits.longestSearch} />
	</FormField>
	<FormField label="Sort by">
		<select name="sort" value={query.sortColumn ?? ''}>
			<option value="">Order of the export</option>
			{#each table.columns as column (column.name)}
				<option value={column.name}>{column.name}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Direction">
		<select name="direction" value={query.isDescending ? sortDirections.descending : sortDirections.ascending}>
			<option value={sortDirections.ascending}>Ascending</option>
			<option value={sortDirections.descending}>Descending</option>
		</select>
	</FormField>
	<button type="submit" class={primaryButtonClasses}>Show rows</button>
	{#if isNarrowed}
		<a href={tableHref} class={quietButtonClasses}>Clear</a>
	{/if}
</form>
