<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import MeetingDayOptions from './MeetingDayOptions.svelte';
	import { meetingDaysOf } from '$lib/data/preOnboarding/meetingSlots';
	import { meetingPlaceLabels, meetingPlaces } from '$lib/data/preOnboarding/preOnboardingRules';

	let { openSlots, given }: { openSlots: string[]; given: Record<string, string> } = $props();

	const days = $derived(meetingDaysOf(openSlots));
</script>

<fieldset class="flex flex-col gap-3 border-t border-hairline pt-6">
	<legend class="mb-3 font-display text-lg text-chalk">A time to meet</legend>
	<FormField label="Day and time, UK time">
		<select name="meetingAt" required value={given.meetingAt ?? ''}>
			<option value="" disabled>Choose a time</option>
			{#each days as day (day.heading)}<MeetingDayOptions {day} />{/each}
		</select>
	</FormField>
	<div class="flex flex-wrap gap-6" role="radiogroup" aria-label="How to meet">
		{#each meetingPlaces as place (place)}
			<label class="flex items-center gap-2 text-chalk">
				<input type="radio" name="meetingPlace" value={place} required checked={given.meetingPlace === place} />
				{meetingPlaceLabels[place]}
			</label>
		{/each}
	</div>
</fieldset>
