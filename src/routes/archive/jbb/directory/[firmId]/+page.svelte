<script lang="ts">
	import FirmView from '$lib/components/legacyArchive/jbbDirectory/FirmView.svelte';

	let { data } = $props();
</script>

<FirmView page={data} />
