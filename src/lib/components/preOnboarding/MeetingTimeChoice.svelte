<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import MeetingDayOptions from './MeetingDayOptions.svelte';
	import { meetingDaysOf } from '$lib/data/preOnboarding/meetingSlots';
	import { meetingPlaceLabels, meetingPlaces } from '$lib/data/preOnboarding/preOnboardingRules';

	let { openSlots, given, isRequired }: { openSlots: string[]; given: Record<string, string[]>; isRequired: boolean } = $props();

	const days = $derived(meetingDaysOf(openSlots));
</script>

<fieldset class="flex flex-col gap-3 border-t border-line pt-6">
	<legend class="mb-3 font-display text-lg text-ink">A time to meet{isRequired ? '' : ', if you would like one'}</legend>
	<FormField label="Day and time, UK time">
		<select name="meetingAt" required={isRequired} value={given.meetingAt?.[0] ?? ''}>
			<option value="" disabled={isRequired}>{isRequired ? 'Choose a time' : 'No meeting for now'}</option>
			{#each days as day (day.heading)}<MeetingDayOptions {day} />{/each}
		</select>
	</FormField>
	<div class="flex flex-wrap gap-6" role="radiogroup" aria-label="How to meet">
		{#each meetingPlaces as place (place)}
			<label class="flex items-center gap-2 text-ink">
				<input type="radio" name="meetingPlace" value={place} required={isRequired} checked={given.meetingPlace?.[0] === place} />
				{meetingPlaceLabels[place]}
			</label>
		{/each}
	</div>
</fieldset>
