<script lang="ts">
	import { archiveFolderHref, folderPageCount, type ArchiveFolderAsked } from '$lib/legacyArchives/archiveFolderAddress';
	import { quietButtonClasses } from '$lib/components/site/formStyles';

	let { filesHref, asked, fileCount }: { filesHref: string; asked: ArchiveFolderAsked; fileCount: number } = $props();

	const { container, folderPath, pageNumber } = $derived(asked);
	const pageCount = $derived(folderPageCount(fileCount));
</script>

{#if pageCount > 1}
	<nav aria-label="Pages of files" class="flex items-center justify-between gap-4">
		{#if pageNumber > 1}
			<a href={archiveFolderHref(filesHref, container, folderPath, pageNumber - 1)} class={quietButtonClasses}>Previous page</a>
		{:else}
			<span></span>
		{/if}
		<span class="text-sm text-ink-subtle">Page {pageNumber} of {pageCount}</span>
		{#if pageNumber < pageCount}
			<a href={archiveFolderHref(filesHref, container, folderPath, pageNumber + 1)} class={quietButtonClasses}>Next page</a>
		{:else}
			<span></span>
		{/if}
	</nav>
{/if}
