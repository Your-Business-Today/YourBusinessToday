<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { PayRun, PayRunLine } from '$lib/data/books/payRuns/payRun';
	import { payRunStatusLabels, withdrawnRun } from '$lib/data/books/payRuns/payRunRules';
	import BooksPressButton from './BooksPressButton.svelte';

	let { run, lines, canApprove }: { run: PayRun; lines: PayRunLine[]; canApprove: boolean } = $props();

	const approvedAt = $derived(run.approvedAt);
	const hasUnpaid = $derived(lines.some((line) => line.paidOn === null));
	const canPress = $derived(canApprove && run.status !== withdrawnRun && hasUnpaid);
</script>

<DashboardPanel title="Approval">
	<div class="flex flex-col gap-3 p-6">
		<p class="text-ink">{payRunStatusLabels[run.status]}: {formatPoundsAndPence(run.total)} over {run.billCount} bill(s).</p>
		<p class="text-sm text-ink-subtle">Drawn up by {run.drawnUpByName} on {formatUkDateTime(run.drawnUpAt)}.</p>
		{#if approvedAt !== null}
			<p class="text-sm text-ink-subtle">Approved by {run.approvedByName} on {formatUkDateTime(approvedAt)}.</p>
		{/if}
		{#if canPress}
			<BooksPressButton action="?/approvePayRun" look="primary" savingLabel="Approving and paying…">Approve and mark paid</BooksPressButton>
		{:else if !canApprove && run.status !== withdrawnRun && hasUnpaid}
			<p class="text-sm text-ink-subtle">A sitting director approves the run; it pays nothing until then.</p>
		{/if}
	</div>
</DashboardPanel>
