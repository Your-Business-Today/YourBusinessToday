<script lang="ts">
	import PipelineView from '$lib/components/legacyArchive/jbbSales/PipelineView.svelte';

	let { data } = $props();
</script>

<PipelineView pipeline={data.pipeline} />
