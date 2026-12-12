<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { allowancePanelTitle } from './leaveWords';
	import { leaveLimits as limits } from '$lib/data/staff/leave/leaveRules';
	import type { LeaveBalance } from '$lib/data/staff/leave/leaveBalance';

	let { balance }: { balance: LeaveBalance } = $props();
</script>

<DashboardPanel title={allowancePanelTitle} isPadded>
	<form method="POST" action="?/setAllowance" class="grid gap-4 md:grid-cols-2">
		<input type="hidden" name="leaveYearStart" value={balance.yearStart} />
		<FormField label="Days this leave year" hint="In place of the pro-rata allowance">
			<input type="number" name="allowanceDays" value={balance.allowanceDays} min="0" max={limits.mostAllowanceDays} step={limits.halfDay} required />
		</FormField>
		<FormField label="Reason">
			<input name="reason" maxlength={limits.reason} required />
		</FormField>
		<div><Button type="submit" look="primary">Set the allowance</Button></div>
	</form>
</DashboardPanel>
