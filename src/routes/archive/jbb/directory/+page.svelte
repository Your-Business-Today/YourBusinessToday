<script lang="ts">
	import DirectoryView from '$lib/components/legacyArchive/jbbDirectory/DirectoryView.svelte';

	let { data } = $props();
</script>

<DirectoryView page={data} />
