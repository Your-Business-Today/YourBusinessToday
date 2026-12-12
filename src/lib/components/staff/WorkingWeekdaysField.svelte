<script lang="ts">
	import { mondayToFriday, weekdayLabelOf, weekdays } from '$lib/data/staff/leave/leaveRules';

	let { chosen = mondayToFriday }: { chosen?: number[] } = $props();
</script>

<fieldset class="flex flex-col gap-1 md:col-span-2">
	<legend class="text-sm font-semibold text-ink-subtle">Days they work</legend>
	<div class="flex flex-wrap gap-4">
		{#each weekdays as weekday (weekday)}
			<label class="flex items-center gap-2 text-sm">
				<input type="checkbox" name="workingWeekdays" value={weekday} checked={chosen.includes(weekday)} />
				{weekdayLabelOf(weekday)}
			</label>
		{/each}
	</div>
</fieldset>
