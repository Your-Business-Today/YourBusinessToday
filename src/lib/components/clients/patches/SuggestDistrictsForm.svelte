<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { inputClasses, quietButtonClasses, selectClasses } from '$lib/components/site/formStyles';
	import { radiusOrder, type RadiusMiles } from '$lib/data/mapRadii';

	let { place, radiusMiles }: { place: string; radiusMiles: RadiusMiles } = $props();
</script>

<form method="GET" class="grid gap-3 sm:grid-cols-[1fr_9rem_auto] sm:items-end">
	<FormField label="Or start from a town or postcode">
		<input name="around" value={place} placeholder="Kingston upon Thames, or KT1 1EU" class={inputClasses} />
	</FormField>
	<FormField label="Within">
		<select name="radius" value={radiusMiles} class={selectClasses}>
			{#each radiusOrder as miles (miles)}
				<option value={miles}>{miles} mile{miles === 1 ? '' : 's'}</option>
			{/each}
		</select>
	</FormField>
	<button type="submit" class={quietButtonClasses}>Suggest districts</button>
</form>
