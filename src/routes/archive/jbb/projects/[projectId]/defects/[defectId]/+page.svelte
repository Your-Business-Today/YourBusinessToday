<script lang="ts">
	import DefectView from '$lib/components/legacyArchive/jbbDefects/DefectView.svelte';

	let { data } = $props();
</script>

<DefectView page={data} />
