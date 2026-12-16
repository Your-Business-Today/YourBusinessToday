<script lang="ts">
	import ManualModuleView from '$lib/components/legacyArchive/jbbManual/ManualModuleView.svelte';

	let { data } = $props();
</script>

<ManualModuleView page={data} />
