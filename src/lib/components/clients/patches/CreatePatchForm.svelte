<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import SuggestDistrictsForm from './SuggestDistrictsForm.svelte';
	import SuggestedDistricts from './SuggestedDistricts.svelte';
	import { inputClasses, panelClasses } from '$lib/components/site/formStyles';
	import { longestPatchName } from '$lib/data/patchRules';
	import type { DistrictSearch, DistrictSuggestion } from '$lib/server/patches/suggestDistricts';

	let { search, suggestion }: { search: DistrictSearch; suggestion: DistrictSuggestion | null } = $props();

	const isSuggested = $derived(suggestion !== null);
</script>

<div id="new-patch" class={panelClasses}>
	<h2 class="font-display text-lg">New territory</h2>
	<form method="POST" action="?/createPatch" class="flex flex-col gap-3">
		<div class="grid gap-3 sm:grid-cols-[1fr_2fr_auto] sm:items-end">
			<FormField label="Name">
				<input name="name" required maxlength={longestPatchName} placeholder="Kingston" class={inputClasses} />
			</FormField>
			<FormField label="Postcode districts">
				<input name="districts" required={!isSuggested} placeholder="KT1 to KT3, TW10" autocapitalize="characters" class={inputClasses} />
			</FormField>
			<SubmitButton savingLabel="Saving…">Save the territory</SubmitButton>
		</div>
		{#if suggestion !== null}
			<SuggestedDistricts {suggestion} />
		{/if}
	</form>
	<SuggestDistrictsForm place={search.place} radiusMiles={search.radiusMiles} />
	<p class="text-xs text-ink-subtle">
		A district is the first half of a postcode. Each one sits in one territory only.
	</p>
</div>
