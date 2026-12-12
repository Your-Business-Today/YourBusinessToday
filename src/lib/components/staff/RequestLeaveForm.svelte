<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { dayPartLabels, dayParts, leaveLimits } from '$lib/data/staff/leave/leaveRules';
</script>

<form method="POST" action="?/requestLeave" class="grid gap-4 md:grid-cols-2">
	<FormField label="First day off">
		<input type="date" name="firstDay" required />
	</FormField>
	<FormField label="Last day off" hint="The same day for one day">
		<input type="date" name="lastDay" required />
	</FormField>
	<FormField label="Part of the day">
		<select name="dayPart">
			{#each dayParts as dayPart (dayPart)}
				<option value={dayPart}>{dayPartLabels[dayPart]}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Note for the approver">
		<input name="note" maxlength={leaveLimits.note} />
	</FormField>
	<div><Button type="submit" look="primary">Ask for the days</Button></div>
</form>
