<script lang="ts">
	import HsAuditView from '$lib/components/legacyArchive/jbbHs/HsAuditView.svelte';

	let { data } = $props();
</script>

<HsAuditView page={data} />
