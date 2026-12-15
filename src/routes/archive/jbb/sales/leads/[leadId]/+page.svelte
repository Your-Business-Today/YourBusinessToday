<script lang="ts">
	import LeadView from '$lib/components/legacyArchive/jbbSales/LeadView.svelte';

	let { data } = $props();
</script>

<LeadView page={data} />
