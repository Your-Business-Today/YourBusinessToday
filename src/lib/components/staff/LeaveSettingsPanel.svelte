<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { settingsPanelTitle } from './leaveWords';
	import { leaveLimits as limits } from '$lib/data/staff/leave/leaveRules';
	import type { LeaveSettings } from '$lib/data/staff/leave/leaveSettings';

	let { settings, refusal = '' }: { settings: LeaveSettings; refusal?: string } = $props();
</script>

<DashboardPanel title={settingsPanelTitle} isPadded errorMessage={refusal}>
	<form method="POST" action="?/saveLeaveSettings" class="grid gap-4 md:grid-cols-2">
		<FormField label="Leave year starts on day">
			<input type="number" name="leaveYearStartDay" value={settings.leaveYearStartDay} min="1" max={limits.lastStartDayOfMonth} step="1" required />
		</FormField>
		<FormField label="Of month" hint="1 is January">
			<input type="number" name="leaveYearStartMonth" value={settings.leaveYearStartMonth} min="1" max={limits.monthsInYear} step="1" required />
		</FormField>
		<FormField label="Days a year for a five-day week" hint="Others get it pro rata">
			<input
				type="number"
				name="fullTimeAllowanceDays"
				value={settings.fullTimeAllowanceDays}
				min="0"
				max={limits.mostAllowanceDays}
				step={limits.halfDay}
				required
			/>
		</FormField>
		<FormField label="Most days carried into next year">
			<input type="number" name="mostDaysCarriedOver" value={settings.mostDaysCarriedOver} min="0" max={limits.mostCarriedDays} step={limits.halfDay} required />
		</FormField>
		<FormField label="Bank holidays">
			<select name="areBankHolidaysIncluded" value={String(settings.areBankHolidaysIncluded)}>
				<option value="true">Come out of the allowance</option>
				<option value="false">Are on top of the allowance</option>
			</select>
		</FormField>
		<div><Button type="submit" look="primary">Save the settings</Button></div>
	</form>
</DashboardPanel>
