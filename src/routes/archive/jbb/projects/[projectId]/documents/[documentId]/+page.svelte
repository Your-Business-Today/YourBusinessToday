<script lang="ts">
	import DocumentView from '$lib/components/legacyArchive/jbbDocuments/DocumentView.svelte';

	let { data } = $props();
</script>

<DocumentView page={data} />
