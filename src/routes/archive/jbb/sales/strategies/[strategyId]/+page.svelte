<script lang="ts">
	import StrategyView from '$lib/components/legacyArchive/jbbSales/StrategyView.svelte';

	let { data } = $props();
</script>

<StrategyView page={data.page} />
