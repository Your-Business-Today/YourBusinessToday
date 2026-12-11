<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { describeBillStanding } from '$lib/data/books/payables/describeBillStanding';
	import { isWaitingOnApprover } from '$lib/data/books/payables/billStanding';
	import type { Payable } from '$lib/data/books/payables/payable';
	import ApprovalDecisionForms from './ApprovalDecisionForms.svelte';

	let { payables, canApprove }: { payables: Payable[]; canApprove: boolean } = $props();

	const waiting = $derived(payables.filter((payable) => isWaitingOnApprover(payable.standing)));
	const actions = { approve: '?/approveBill', sendBack: '?/holdBill' };
	const holding = { label: 'Or hold it', hint: 'Say why it is not to be paid yet; whoever pays the bills reads this.', button: 'Hold it', saving: 'Holding…' };
</script>

<DashboardPanel title="Bills waiting for approval">
	{#if waiting.length === 0}
		<p class="p-6 text-sm text-ink-subtle">No bill waits for its approver.</p>
	{/if}
	<ul class="flex flex-col divide-y divide-line px-6">
		{#each waiting as payable (payable.expenseId)}
			<li class="flex flex-col gap-2 py-3">
				<p class="font-semibold text-ink">{payable.supplier}: {payable.description}, {formatPoundsAndPence(payable.amount)}</p>
				<p class="text-sm text-ink-subtle">{describeBillStanding(payable.standing)}</p>
				{#if canApprove}
					<ApprovalDecisionForms {actions} fields={{ expenseId: payable.expenseId }} decline={holding} />
				{/if}
			</li>
		{/each}
	</ul>
</DashboardPanel>
