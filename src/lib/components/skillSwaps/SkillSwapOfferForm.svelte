<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
	import { skillSwapFields, skillSwapLimits } from '$lib/data/skillSwaps/skillSwap';
	import TradingBusinessField from './TradingBusinessField.svelte';
	import { skillSwapWords } from './skillSwapWords';

	let { businesses }: { businesses: BusinessProfile[] } = $props();

	const tracker = new FormTracker();
</script>

<DashboardPanel title={skillSwapWords.offerTitle} isPadded>
	<form method="POST" action="?/offer" use:enhance={tracker.submit()} class="flex flex-col gap-4">
		<TradingBusinessField {businesses} />
		<FormField label={skillSwapWords.offerLabel}>
			<textarea name={skillSwapFields.offering} rows="2" required maxlength={skillSwapLimits.longestOffering} placeholder={skillSwapWords.offerExample}></textarea>
		</FormField>
		<div class="flex flex-col items-start gap-1">
			<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{skillSwapWords.offerPress}</Button>
			<FormErrorNote message={tracker.errorMessage} />
		</div>
	</form>
</DashboardPanel>
