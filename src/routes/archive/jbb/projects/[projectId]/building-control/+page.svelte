<script lang="ts">
	import BuildingControlView from '$lib/components/legacyArchive/jbbBuildingControl/BuildingControlView.svelte';

	let { data } = $props();
</script>

<BuildingControlView page={data} />
