<script lang="ts">
	import HsView from '$lib/components/legacyArchive/jbbHs/HsView.svelte';

	let { data } = $props();
</script>

<HsView register={data} />
