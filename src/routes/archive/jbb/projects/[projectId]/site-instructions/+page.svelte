<script lang="ts">
	import SiteInstructionsView from '$lib/components/legacyArchive/jbbInstructions/SiteInstructionsView.svelte';

	let { data } = $props();
</script>

<SiteInstructionsView register={data} />
