<script lang="ts">
	import LeadsView from '$lib/components/legacyArchive/jbbSales/LeadsView.svelte';

	let { data } = $props();
</script>

<LeadsView register={data.register} hasArrived={data.archive !== null} />
