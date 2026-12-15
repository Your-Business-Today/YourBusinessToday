<script lang="ts">
	import PoliciesView from '$lib/components/legacyArchive/jbbPolicies/PoliciesView.svelte';

	let { data } = $props();
</script>

<PoliciesView page={data} hasArrived={data.archive !== null} />
