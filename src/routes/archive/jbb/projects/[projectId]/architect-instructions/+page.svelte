<script lang="ts">
	import ArchitectInstructionsView from '$lib/components/legacyArchive/jbbInstructions/ArchitectInstructionsView.svelte';

	let { data } = $props();
</script>

<ArchitectInstructionsView register={data} />
