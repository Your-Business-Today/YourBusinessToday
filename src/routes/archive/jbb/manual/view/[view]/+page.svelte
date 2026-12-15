<script lang="ts">
	import ManualRoleView from '$lib/components/legacyArchive/jbbManual/ManualRoleView.svelte';

	let { data } = $props();
</script>

<ManualRoleView page={data} hasArrived={data.archive !== null} />
