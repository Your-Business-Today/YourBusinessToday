<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
	import { skillSwapFields } from '$lib/data/skillSwaps/skillSwap';
	import { skillSwapWords } from './skillSwapWords';

	let { businesses }: { businesses: BusinessProfile[] } = $props();
</script>

<FormField label={skillSwapWords.business}>
	<select name={skillSwapFields.organisationId} required>
		{#each businesses as business (business.organisationId)}
			<option value={business.organisationId}>{business.tradingName}</option>
		{/each}
	</select>
</FormField>
