<script lang="ts">
	import FirmDocumentItem from './FirmDocumentItem.svelte';
	import type { FirmDocument } from '$lib/legacyArchives/jbb/directory/firmDocuments';

	let { documents }: { documents: FirmDocument[] } = $props();
</script>

<ul class="divide-y divide-line">
	{#each documents as document (document.documentId)}<FirmDocumentItem {document} />{/each}
</ul>
