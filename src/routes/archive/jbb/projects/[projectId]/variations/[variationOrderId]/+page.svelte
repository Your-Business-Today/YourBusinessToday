<script lang="ts">
	import VariationRecordView from '$lib/components/legacyArchive/jbbVariations/VariationRecordView.svelte';

	let { data } = $props();
</script>

<VariationRecordView record={data.record} />
