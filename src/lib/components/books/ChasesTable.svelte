<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { Chase } from '$lib/data/books/chases/chase';
	import { chaseMethodLabels } from '$lib/data/books/chases/chaseRules';

	let { chases, customerNameOf = null }: { chases: Chase[]; customerNameOf?: ((chase: Chase) => string) | null } = $props();

	const emptyMessage = 'No chase is on the register yet.';
	const dayOr = (day: string | null) => (day === null ? '—' : formatBritishDate(day));
	const promiseOf = (chase: Chase) => (chase.promisedAmount === null ? '—' : formatPoundsAndPence(chase.promisedAmount));
	const customerColumn: RecordsColumn<Chase>[] = $derived(customerNameOf === null ? [] : [{ key: 'customer', label: 'Customer', sortValue: customerNameOf }]);
	const columns: RecordsColumn<Chase>[] = $derived([
		{ key: 'chasedOn', label: 'Chased', sortValue: (chase) => chase.chasedOn },
		...customerColumn,
		{ key: 'method', label: 'How', sortValue: (chase) => chaseMethodLabels[chase.method] },
		{ key: 'by', label: 'By', isWideOnly: true },
		{ key: 'note', label: 'What was said', isWideOnly: true },
		{ key: 'promised', label: 'Promised', isFigure: true },
		{ key: 'promisedOn', label: 'By', isWideOnly: true },
		{ key: 'nextChase', label: 'Chase again', sortValue: (chase) => chase.nextChaseOn ?? '' },
		{ key: 'invoices', label: 'Invoices' }
	]);
</script>

<RecordsTable label="Chases" {columns} rows={chases} keyOf={(chase) => chase.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(chase)}
		<RecordsCell label="Chased">{formatBritishDate(chase.chasedOn)}</RecordsCell>
		{#if customerNameOf !== null}
			<RecordsCell label="Customer">{customerNameOf(chase)}</RecordsCell>
		{/if}
		<RecordsCell label="How">{chaseMethodLabels[chase.method]}</RecordsCell>
		<RecordsCell label="By" isWideOnly>{chase.chasedByName}</RecordsCell>
		<RecordsCell label="What was said" isWideOnly>{chase.note}</RecordsCell>
		<RecordsCell kind="figure" label="Promised">{promiseOf(chase)}</RecordsCell>
		<RecordsCell label="Promised by" isWideOnly>{dayOr(chase.promisedOn)}</RecordsCell>
		<RecordsCell label="Chase again">{dayOr(chase.nextChaseOn)}</RecordsCell>
		<RecordsCell label="Invoices">{chase.invoiceNumbers.join(', ')}</RecordsCell>
	{/snippet}
</RecordsTable>
