<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { CashflowItemRow } from '$lib/data/books/page/cashflowRows';
	import type { ItemPlacing } from '$lib/data/books/cashflow/weeks/cashflowGroups';
	import CashflowItemChangeCell from './CashflowItemChangeCell.svelte';
	import CashflowItemPlacingForm from './CashflowItemPlacingForm.svelte';
	import CashflowItemCostCentreForm from './CashflowItemCostCentreForm.svelte';
	import type { ItemCostCentreChoices } from '$lib/data/books/presses/itemCostCentreChoices';

	let {
		items,
		placings,
		costCentreChoices
	}: { items: CashflowItemRow[]; placings: Record<string, ItemPlacing>; costCentreChoices: ItemCostCentreChoices } = $props();

	const emptyMessage =
		'No forecast items are kept yet. Add the money the directors expect in and out here, or your Claude adds it through the Your Business Today connector; running billing schedules count by themselves.';

	const directionOf = ({ settings }: CashflowItemRow) => settings.direction;

	const columns: RecordsColumn<CashflowItemRow>[] = [
		{ key: 'title', label: 'Item', sortValue: (item) => item.title },
		{ key: 'way', label: 'In or out', sortValue: (item) => item.way },
		{ key: 'amount', label: 'Amount', isFigure: true, sortValue: (item) => item.amount },
		{ key: 'repeats', label: 'How often', isWideOnly: true, sortValue: (item) => item.repeats },
		{ key: 'months', label: 'Months', isWideOnly: true },
		{ key: 'notes', label: 'Notes', isWideOnly: true },
		{ key: 'week', label: 'Week grid' },
		{ key: 'costCentre', label: 'Cost centre', isWideOnly: true },
		{ key: 'change', label: 'Change' }
	];
</script>

<div class="relative overflow-x-auto">
<RecordsTable label="Forecast items" {columns} rows={items} keyOf={(item) => item.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(item)}
		<RecordsCell label="Item">{item.title}</RecordsCell>
		<RecordsCell label="In or out">{item.way}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{formatPoundsAndPence(item.amount)}</RecordsCell>
		<RecordsCell label="How often" isWideOnly>{item.repeats}</RecordsCell>
		<RecordsCell label="Months" isWideOnly>{item.months}</RecordsCell>
		<RecordsCell label="Notes" isWideOnly>{item.notes}</RecordsCell>
		<RecordsCell label="Week grid"><CashflowItemPlacingForm itemId={item.id} direction={directionOf(item)} placing={placings[item.id]} /></RecordsCell>
		<RecordsCell label="Cost centre" isWideOnly><CashflowItemCostCentreForm itemId={item.id} choices={costCentreChoices} /></RecordsCell>
		<RecordsCell label="Change"><CashflowItemChangeCell {item} /></RecordsCell>
	{/snippet}
</RecordsTable>
</div>
