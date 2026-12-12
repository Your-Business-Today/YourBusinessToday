<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import LeaveRequestsTable from './LeaveRequestsTable.svelte';
	import RequestLeaveForm from './RequestLeaveForm.svelte';
	import { balanceLines, holidayPanelTitle, statutoryWarning } from './leaveWords';
	import { takenLines } from './leaveFigureWords';
	import type { PersonLeave } from '$lib/data/staff/leave/personLeave';

	let { leave, today, refusal = '' }: { leave: PersonLeave; today: string; refusal?: string } = $props();

	const warning = $derived(statutoryWarning(leave.balance));
</script>

<DashboardPanel title={holidayPanelTitle} isPadded errorMessage={refusal}>
	<div class="flex flex-col gap-4">
		<ul class="flex flex-col gap-1 text-sm">
			{#each [...balanceLines(leave.balance), ...takenLines(leave)] as line (line)}
				<li>{line}</li>
			{/each}
		</ul>
		{#if warning !== ''}
			<p class="text-sm font-medium text-negative">{warning}</p>
		{/if}
		<LeaveRequestsTable requests={leave.requests} {today} isOwn={leave.isOwn} canDecide={leave.canDecide} />
		{#if leave.canAsk}
			<RequestLeaveForm />
		{/if}
	</div>
</DashboardPanel>
