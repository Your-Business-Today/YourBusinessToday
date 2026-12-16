<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { CashflowDirections } from '$lib/data/books/cashflow/cashflowItem';
	import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
	import { briefWords, directionWords } from './morningBriefWords';
	import type { BriefMoney, BriefMoneyLine } from '$lib/data/morningBrief/morningBrief';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { CashflowDirection } from '$lib/data/books/cashflow/cashflowItem';

	let { money }: { money: BriefMoney } = $props();

	type DirectedLine = BriefMoneyLine & { direction: CashflowDirection; key: string };

	const directed = (direction: CashflowDirection) => (line: BriefMoneyLine, index: number) => ({ ...line, direction, key: `${direction}-${index}` });
	const rows: DirectedLine[] = $derived([
		...money.dueIn.map(directed(CashflowDirections.moneyIn)),
		...money.dueOut.map(directed(CashflowDirections.moneyOut))
	]);

	const columns: RecordsColumn<DirectedLine>[] = [
		{ key: 'day', label: 'Day', sortValue: (line) => line.day },
		{ key: 'direction', label: 'Way' },
		{ key: 'source', label: 'From' },
		{ key: 'amount', label: 'Amount', isFigure: true, sortValue: (line) => line.amount }
	];
</script>

<RecordsTable label={briefHeadings.money} {columns} {rows} keyOf={(line) => line.key} emptyMessage={briefWords.nothingDue} isDense isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Day">{formatBritishDate(line.day)}</RecordsCell>
		<RecordsCell kind="status" label="Way">{directionWords[line.direction]}</RecordsCell>
		<RecordsCell label="From">{line.source}</RecordsCell>
		<RecordsCell kind="figure" label="Amount" tone={line.direction === CashflowDirections.moneyIn ? 'positive' : 'plain'}>{formatPoundsAndPence(line.amount)}</RecordsCell>
	{/snippet}
</RecordsTable>
