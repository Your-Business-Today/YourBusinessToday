<script lang="ts">
	import { photoHrefOf } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
	import type { FirmDocument } from '$lib/legacyArchives/jbb/directory/firmDocuments';

	let { document }: { document: FirmDocument } = $props();

	const href = $derived(photoHrefOf(document.fileId));
</script>

{#if href !== null}<a {href} target="_blank" rel="noopener" class="underline">{document.fileName}</a>{:else}{document.fileName}{/if}
