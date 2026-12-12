<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import WorkingWeekdaysField from './WorkingWeekdaysField.svelte';
	import { engagementChoices, engagementLabels, staffLimits as limits } from '$lib/data/staff/staffRules';
	import { noLineManager } from './staffWords';
	import type { StaffDetails, StaffMember } from '$lib/data/staff/staffDetails';

	let { details = null, managers }: { details?: StaffDetails | null; managers: StaffMember[] } = $props();
</script>

<div class="grid gap-4 md:grid-cols-2">
	<FormField label="Full name">
		<input name="fullName" value={details?.fullName ?? ''} maxlength={limits.fullName} required />
	</FormField>
	<FormField label="Role">
		<input name="jobTitle" value={details?.jobTitle ?? ''} maxlength={limits.jobTitle} />
	</FormField>
	<FormField label="Engaged as">
		<select name="engagement" value={details?.engagement ?? engagementChoices[0]} required>
			{#each engagementChoices as choice (choice)}
				<option value={choice}>{engagementLabels[choice]}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Line manager">
		<select name="lineManagerId" value={details?.lineManagerId ?? ''}>
			<option value="">{noLineManager}</option>
			{#each managers as manager (manager.id)}
				<option value={manager.id}>{manager.fullName}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Started">
		<input type="date" name="startDate" value={details?.startDate ?? ''} required />
	</FormField>
	<FormField label="Left" hint="Leave blank while they still work here">
		<input type="date" name="leavingDate" value={details?.leavingDate ?? ''} />
	</FormField>
	<FormField label="Days a week">
		<input
			type="number"
			name="workingDaysPerWeek"
			value={details?.workingDaysPerWeek ?? 5}
			min={limits.fewestWorkingDays}
			max={limits.mostWorkingDays}
			step={limits.workingDaysStep}
			required
		/>
	</FormField>
	<FormField label="Hours a week">
		<input type="number" name="hoursPerWeek" value={details?.hoursPerWeek ?? ''} min="0" max={limits.mostHoursPerWeek} step={limits.hoursStep} required />
	</FormField>
	<WorkingWeekdaysField chosen={details?.workingWeekdays} />
</div>
