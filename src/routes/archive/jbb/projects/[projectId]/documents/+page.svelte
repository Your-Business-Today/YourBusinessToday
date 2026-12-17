<script lang="ts">
	import DocumentsView from '$lib/components/legacyArchive/jbbDocuments/DocumentsView.svelte';

	let { data } = $props();
</script>

<DocumentsView page={data} />
