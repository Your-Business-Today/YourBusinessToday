<script lang="ts">
	import { archiveRowsHref, type ArchiveRowsQuery } from '$lib/legacyArchives/archiveRowsQuery';
	import { quietButtonClasses } from '$lib/components/site/formStyles';

	let { tableHref, query, pageCount }: { tableHref: string; query: ArchiveRowsQuery; pageCount: number } = $props();

	const { pageNumber } = $derived(query);
</script>

{#if pageCount > 1}
	<nav aria-label="Pages of rows" class="flex items-center justify-between gap-4">
		{#if pageNumber > 1}
			<a href={archiveRowsHref(tableHref, query, pageNumber - 1)} class={quietButtonClasses}>Previous page</a>
		{:else}
			<span></span>
		{/if}
		<span class="text-sm text-ink-subtle">Page {pageNumber} of {pageCount}</span>
		{#if pageNumber < pageCount}
			<a href={archiveRowsHref(tableHref, query, pageNumber + 1)} class={quietButtonClasses}>Next page</a>
		{:else}
			<span></span>
		{/if}
	</nav>
{/if}
