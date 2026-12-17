<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { VatLiability } from '$lib/data/books/hmrc/vatBalance';

	type Numbered = VatLiability & { position: number };

	let { liabilities }: { liabilities: VatLiability[] } = $props();

	const numbered: Numbered[] = $derived(liabilities.map((liability, position) => ({ ...liability, position })));

	const columns: RecordsColumn<Numbered>[] = [
		{ key: 'periodFrom', label: 'Period' },
		{ key: 'chargeType', label: 'Charge', isWideOnly: true },
		{ key: 'originalAmount', label: 'Charged', isFigure: true },
		{ key: 'outstandingAmount', label: 'Outstanding', isFigure: true },
		{ key: 'dueOn', label: 'Due' }
	];
	const emptyMessage = 'HMRC holds no VAT charges for the last year, or they have not been read yet.';
	const keyOf = (liability: Numbered) => String(liability.position);
	const dueWords = (dueOn: string | null) => (dueOn === null ? '' : formatBritishDate(dueOn));
</script>

<RecordsTable label="VAT charges" {columns} rows={numbered} {keyOf} {emptyMessage} isCardsOnPhone>
	{#snippet cells(liability)}
		<RecordsCell label="Period">{formatBritishDate(liability.periodFrom)} to {formatBritishDate(liability.periodTo)}</RecordsCell>
		<RecordsCell label="Charge" isWideOnly>{liability.chargeType}</RecordsCell>
		<RecordsCell label="Charged" kind="figure">{formatPoundsAndPence(liability.originalAmount)}</RecordsCell>
		<RecordsCell label="Outstanding" kind="figure">{formatPoundsAndPence(liability.outstandingAmount ?? 0)}</RecordsCell>
		<RecordsCell label="Due">{dueWords(liability.dueOn)}</RecordsCell>
	{/snippet}
</RecordsTable>
