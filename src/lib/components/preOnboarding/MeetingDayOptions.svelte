<script lang="ts">
	import { formatUkTime } from '$lib/data/britishDate';
	import type { MeetingDay } from '$lib/data/preOnboarding/meetingSlots';

	let { day }: { day: MeetingDay } = $props();
</script>

<optgroup label={day.heading}>
	{#each day.slots as slot (slot)}
		<option value={slot}>{day.heading}, {formatUkTime(slot)}</option>
	{/each}
</optgroup>
