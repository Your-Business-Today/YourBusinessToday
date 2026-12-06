<script lang="ts">
	import SuggestedDistrictTick from './SuggestedDistrictTick.svelte';
	import type { DistrictSuggestion } from '$lib/server/patches/suggestDistricts';

	let { suggestion }: { suggestion: DistrictSuggestion } = $props();

	const unit = $derived(suggestion.radiusMiles === 1 ? 'mile' : 'miles');
</script>

<fieldset class="flex flex-col gap-2">
	<legend class="text-sm text-ink-muted">
		Districts within {suggestion.radiusMiles} {unit} of {suggestion.around}. Untick any you do not want.
	</legend>
	<ul class="flex flex-wrap gap-x-5 gap-y-2">
		{#each suggestion.districts as district (district.outcode)}
			<li><SuggestedDistrictTick {district} /></li>
		{/each}
	</ul>
</fieldset>
