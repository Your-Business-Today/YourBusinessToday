<script lang="ts">
	import DefectsView from '$lib/components/legacyArchive/jbbDefects/DefectsView.svelte';

	let { data } = $props();
</script>

<DefectsView page={data} />
