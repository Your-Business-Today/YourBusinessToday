<script lang="ts">
	import InspectionView from '$lib/components/legacyArchive/jbbBuildingControl/InspectionView.svelte';

	let { data } = $props();
</script>

<InspectionView page={data} />
