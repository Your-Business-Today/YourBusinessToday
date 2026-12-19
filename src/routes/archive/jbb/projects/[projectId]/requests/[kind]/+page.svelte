<script lang="ts">
	import RequestRegisterView from '$lib/components/legacyArchive/jbbRequests/RequestRegisterView.svelte';

	let { data } = $props();
</script>

<RequestRegisterView register={data} />
