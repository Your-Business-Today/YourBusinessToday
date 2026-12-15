<script lang="ts">
	import EstimateView from '$lib/components/legacyArchive/jbbSales/EstimateView.svelte';

	let { data } = $props();
</script>

<EstimateView page={data} />
