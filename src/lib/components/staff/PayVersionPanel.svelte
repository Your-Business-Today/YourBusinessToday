<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PayFiguresTable from './PayFiguresTable.svelte';
	import { payVersionInWords } from './payWords';
	import { employerFigures, paidFigures } from '$lib/data/staff/pay/payRules';
	import type { PayLine } from '$lib/data/staff/pay/payFigures';
	import type { PayVersion } from '$lib/data/staff/pay/payPeriod';

	let {
		version,
		nameOf,
		canApprove = false,
		refusal = ''
	}: { version: PayVersion; nameOf: (line: PayLine) => string; canApprove?: boolean; refusal?: string } = $props();

	const heading = $derived(payVersionInWords(version));
	const isWaiting = $derived(canApprove && version.approvedAt === null);
</script>

<DashboardPanel title={heading} errorMessage={refusal}>
	<div class="flex flex-col gap-4 pb-4">
		<PayFiguresTable lines={version.lines} figures={paidFigures} {nameOf} label={`${heading}: what each person was paid`} />
		<PayFiguresTable lines={version.lines} figures={employerFigures} {nameOf} label={`${heading}: what the company paid on top`} />
		{#if isWaiting}
			<form method="POST" action="?/approveFigures" class="px-6">
				<input type="hidden" name="versionId" value={version.id} />
				<Button type="submit" look="primary">Approve these figures</Button>
			</form>
		{/if}
	</div>
</DashboardPanel>
