<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { documentDownloadHref, writtenDownloadKinds } from './documentAddress';
	import { documentsHrefOf } from '$lib/projectDocuments/documentOwner';
	import { headerButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import type { KeptDocument } from '$lib/projectDocuments/projectDocument';

	let { document }: { document: KeptDocument } = $props();
</script>

<div class="flex flex-wrap items-center justify-between gap-3 print:hidden">
	<a href={documentsHrefOf(document.owner)} class="inline-flex items-center gap-1 font-display text-xs text-ink-muted transition hover:text-ink"><LineIcon kind="arrowLeft" class="h-4 w-4 shrink-0" />Documents</a>
	<div class="flex flex-wrap items-center gap-2">
		{#if document.isWritten}
			<button type="button" onclick={() => window.print()} class={headerButtonClasses}>Print or save as PDF</button>
			<a href={documentDownloadHref(document, writtenDownloadKinds.markdown)} data-sveltekit-reload class={headerButtonClasses}>Markdown</a>
			<a href={documentDownloadHref(document, writtenDownloadKinds.word)} data-sveltekit-reload class={headerButtonClasses}>Download as Word</a>
		{:else}
			<a href={documentDownloadHref(document)} data-sveltekit-reload class={headerButtonClasses}>Download {document.filename}</a>
		{/if}
	</div>
</div>
