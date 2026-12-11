<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';
	import ChaseHoldForm from './ChaseHoldForm.svelte';

	let { standings }: { standings: InvoiceChaseStanding[] } = $props();

	const emptyMessage = 'Nothing is owed: every issued invoice to this customer is paid.';
	const dayOr = (day: string | null, none: string) => (day === null ? none : formatBritishDate(day));
	const columns: RecordsColumn<InvoiceChaseStanding>[] = [
		{ key: 'invoice', label: 'Invoice', sortValue: (standing) => standing.printedNumber },
		{ key: 'due', label: 'Due', sortValue: (standing) => standing.dueDate },
		{ key: 'owed', label: 'Owed', isFigure: true, sortValue: (standing) => standing.owed },
		{ key: 'lastChased', label: 'Last chased', isWideOnly: true, sortValue: (standing) => standing.lastChasedOn ?? '' },
		{ key: 'nextChase', label: 'Chase again', sortValue: (standing) => standing.nextChaseOn ?? '' },
		{ key: 'hold', label: 'Hold' }
	];
</script>

<RecordsTable label="Unpaid invoices and their chasing" {columns} rows={standings} keyOf={(standing) => standing.invoiceId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(standing)}
		<RecordsCell label="Invoice">{standing.printedNumber}</RecordsCell>
		<RecordsCell label="Due">{formatBritishDate(standing.dueDate)}</RecordsCell>
		<RecordsCell kind="figure" label="Owed">{formatPoundsAndPence(standing.owed)}</RecordsCell>
		<RecordsCell label="Last chased" isWideOnly>{dayOr(standing.lastChasedOn, 'Never')}</RecordsCell>
		<RecordsCell label="Chase again">{standing.isDueToChase ? 'Due now' : dayOr(standing.nextChaseOn, '—')}</RecordsCell>
		<RecordsCell label="Hold"><ChaseHoldForm {standing} /></RecordsCell>
	{/snippet}
</RecordsTable>
