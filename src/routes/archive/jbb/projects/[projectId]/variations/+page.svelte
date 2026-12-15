<script lang="ts">
	import VariationRegisterView from '$lib/components/legacyArchive/jbbVariations/VariationRegisterView.svelte';

	let { data } = $props();
</script>

<VariationRegisterView register={data} />
