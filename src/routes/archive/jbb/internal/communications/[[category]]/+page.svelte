<script lang="ts">
	import FamilyCommunicationsView from '$lib/components/legacyArchive/jbbCommunications/FamilyCommunicationsView.svelte';

	let { data } = $props();
</script>

<FamilyCommunicationsView page={data} />
