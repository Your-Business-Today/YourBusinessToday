<script lang="ts">
	import PartiesView from '$lib/components/legacyArchive/jbbDirectory/PartiesView.svelte';
	import { architectPageWords } from '$lib/legacyArchives/jbb/directory/partyPageWords';

	let { data } = $props();
</script>

<PartiesView parties={data.parties} words={architectPageWords} />
