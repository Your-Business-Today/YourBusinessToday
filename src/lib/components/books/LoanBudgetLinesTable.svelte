<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { BudgetLineRow } from '$lib/data/books/page/loanBudgetRows';
	import BudgetLinePresses from './BudgetLinePresses.svelte';
	import BudgetLineModal from './BudgetLineModal.svelte';
	import LoanSpendModal from './LoanSpendModal.svelte';

	let { lines, label, loanBudgetId }: { lines: BudgetLineRow[]; label: string; loanBudgetId: string } = $props();

	const emptyMessage = 'No budget lines yet. Add each line the directors agree, a director approves it, and each spend from it is recorded against it.';
	let chosenLine: BudgetLineRow | null = $state(null);
	let isChanging = $state(false);
	let isRecordingSpend = $state(false);

	function change(line: BudgetLineRow) {
		chosenLine = line;
		isChanging = true;
	}

	function recordSpend(line: BudgetLineRow) {
		chosenLine = line;
		isRecordingSpend = true;
	}

	const columns: RecordsColumn<BudgetLineRow>[] = [
		{ key: 'purpose', label: 'Spent on', sortValue: (line) => line.purpose },
		{ key: 'amount', label: 'Budget', isFigure: true, sortValue: (line) => line.amount },
		{ key: 'spent', label: 'Spent', isFigure: true, sortValue: (line) => line.spent },
		{ key: 'left', label: 'Left', isFigure: true, sortValue: (line) => line.left },
		{ key: 'expectedReturn', label: 'Expected return', isWideOnly: true },
		{ key: 'approval', label: 'Approved by', sortValue: (line) => line.approval },
		{ key: 'presses', label: '' }
	];
</script>

<RecordsTable {label} {columns} rows={lines} keyOf={(line) => line.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Spent on">{line.purpose}</RecordsCell>
		<RecordsCell kind="figure" label="Budget">{formatPoundsAndPence(line.amount)}</RecordsCell>
		<RecordsCell kind="figure" label="Spent">{formatPoundsAndPence(line.spent)}</RecordsCell>
		<RecordsCell kind="figure" label="Left">{formatPoundsAndPence(line.left)}</RecordsCell>
		<RecordsCell label="Expected return" isWideOnly>{line.expectedReturn}</RecordsCell>
		<RecordsCell label="Approved by">{line.approval}</RecordsCell>
		<RecordsCell kind="actions"><BudgetLinePresses {line} onChange={change} onRecordSpend={recordSpend} /></RecordsCell>
	{/snippet}
</RecordsTable>

{#if chosenLine !== null}
	<BudgetLineModal {loanBudgetId} line={chosenLine} bind:isOpen={isChanging} />
	<LoanSpendModal line={chosenLine} bind:isOpen={isRecordingSpend} />
{/if}
