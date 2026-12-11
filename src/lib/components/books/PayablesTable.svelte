<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { BadgeTone } from '$lib/components/site/badgeTones';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { BillStanding } from '$lib/data/books/payables/billStanding';
	import type { Payable } from '$lib/data/books/payables/payable';

	let { payables }: { payables: Payable[] } = $props();

	const emptyMessage = 'Nothing is owed: every cost in the books is paid.';
	const standingBadges: Record<BillStanding['state'], { label: string; tone: BadgeTone }> = {
		not_needed: { label: 'No approval needed', tone: 'neutral' },
		awaiting: { label: 'Awaiting approval', tone: 'notStarted' },
		approved: { label: 'Approved', tone: 'positive' },
		held: { label: 'Held', tone: 'warning' }
	};
	const badgeOf = (standing: BillStanding) => standingBadges[standing.state];
	const stateOf = (standing: BillStanding) => standing.state;
	const columns: RecordsColumn<Payable>[] = [
		{ key: 'due', label: 'Due', sortValue: (payable) => payable.dueOn ?? '' },
		{ key: 'supplier', label: 'Supplier', sortValue: (payable) => payable.supplier },
		{ key: 'reference', label: 'Reference', isWideOnly: true },
		{ key: 'description', label: 'For', isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true, sortValue: (payable) => payable.amount },
		{ key: 'standing', label: 'Approval', sortValue: (payable) => stateOf(payable.standing) }
	];
</script>

<RecordsTable label="Unpaid bills" {columns} rows={payables} keyOf={(payable) => payable.expenseId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(payable)}
		{@const badge = badgeOf(payable.standing)}
		<RecordsCell label="Due">
			{payable.dueOn === null ? 'No due day' : formatBritishDate(payable.dueOn)}
			{#if payable.isOverdue}<Badge label="Overdue" tone="negative" hasDot />{/if}
		</RecordsCell>
		<RecordsCell label="Supplier">{payable.supplier}</RecordsCell>
		<RecordsCell label="Reference" isWideOnly>{payable.reference}</RecordsCell>
		<RecordsCell label="For" isWideOnly>{payable.description}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{formatPoundsAndPence(payable.amount)}</RecordsCell>
		<RecordsCell kind="status" label="Approval"><Badge label={badge.label} tone={badge.tone} hasDot /></RecordsCell>
	{/snippet}
</RecordsTable>
