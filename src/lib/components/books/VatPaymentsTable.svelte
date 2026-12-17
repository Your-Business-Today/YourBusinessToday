<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { VatPayment } from '$lib/data/books/hmrc/vatBalance';

	type Numbered = VatPayment & { position: number };

	let { payments }: { payments: VatPayment[] } = $props();

	const numbered: Numbered[] = $derived(payments.map((payment, position) => ({ ...payment, position })));

	const columns: RecordsColumn<Numbered>[] = [
		{ key: 'receivedOn', label: 'Received' },
		{ key: 'amount', label: 'Paid', isFigure: true }
	];
	const emptyMessage = 'HMRC holds no VAT payments for the last year, or they have not been read yet.';
	const receivedWords = (receivedOn: string | null) => (receivedOn === null ? 'Not yet received' : formatBritishDate(receivedOn));
</script>

<RecordsTable label="VAT payments" {columns} rows={numbered} keyOf={(payment) => String(payment.position)} {emptyMessage} isCardsOnPhone>
	{#snippet cells(payment)}
		<RecordsCell label="Received">{receivedWords(payment.receivedOn)}</RecordsCell>
		<RecordsCell label="Paid" kind="figure">{formatPoundsAndPence(payment.amount)}</RecordsCell>
	{/snippet}
</RecordsTable>
