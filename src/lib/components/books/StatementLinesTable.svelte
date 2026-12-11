<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { statementLineKindLabels } from '$lib/data/books/statements/statementRules';
	import type { StatementLine } from '$lib/data/books/statements/supplierStatement';
	import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';
	import StatementLineMatchForm from './StatementLineMatchForm.svelte';

	let { lines, bills, label }: { lines: StatementLine[]; bills: SupplierBill[]; label: string } = $props();

	const columns: RecordsColumn<StatementLine>[] = [
		{ key: 'lineOn', label: 'Day', sortValue: (line) => line.lineOn },
		{ key: 'kind', label: 'Kind', sortValue: (line) => line.kind },
		{ key: 'reference', label: 'Reference', isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true, sortValue: (line) => line.amount },
		{ key: 'bill', label: 'Bill' }
	];
</script>

<RecordsTable {label} {columns} rows={lines} keyOf={(line) => line.id} emptyMessage="None." isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Day">{formatBritishDate(line.lineOn)}</RecordsCell>
		<RecordsCell label="Kind">{statementLineKindLabels[line.kind]}</RecordsCell>
		<RecordsCell label="Reference" isWideOnly>{line.reference}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{formatPoundsAndPence(line.amount)}</RecordsCell>
		<RecordsCell label="Bill"><StatementLineMatchForm {line} {bills} /></RecordsCell>
	{/snippet}
</RecordsTable>
