<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { notApprovedToTell, tellIntroduction, tellPanelTitle } from './payslipWords';

	let { isApproved, refusal = '' }: { isApproved: boolean; refusal?: string } = $props();
</script>

<DashboardPanel title={tellPanelTitle} isPadded errorMessage={refusal}>
	<div class="flex flex-col gap-4">
		<p class="text-sm">{isApproved ? tellIntroduction : notApprovedToTell}</p>
		{#if isApproved}
			<form method="POST" action="?/tellPayslips">
				<Button type="submit" look="primary">Email everyone their payslip is ready</Button>
			</form>
		{/if}
	</div>
</DashboardPanel>
