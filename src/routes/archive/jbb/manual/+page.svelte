<script lang="ts">
	import ManualMasterView from '$lib/components/legacyArchive/jbbManual/ManualMasterView.svelte';

	let { data } = $props();
</script>

<ManualMasterView modules={data.modules} hasArrived={data.archive !== null} />
