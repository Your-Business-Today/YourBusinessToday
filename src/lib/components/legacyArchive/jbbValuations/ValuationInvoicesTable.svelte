<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import InvoiceStatusCell from './InvoiceStatusCell.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { moneyOf, monthOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { ArchivedValuationInvoice } from '$lib/legacyArchives/jbb/valuations/archivedValuationInvoice';

	let { invoices }: { invoices: ArchivedValuationInvoice[] } = $props();

	const nothingPaid = '—';
	const columns: RecordsColumn<ArchivedValuationInvoice>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'period', label: 'Period', isWideOnly: true },
		{ key: 'amount', label: 'Amount £', isFigure: true },
		{ key: 'status', label: 'Status' },
		{ key: 'xeroDate', label: 'Xero date', isWideOnly: true },
		{ key: 'paid', label: 'Paid £', isFigure: true, isWideOnly: true },
		{ key: 'report', label: 'Report', isWideOnly: true }
	];
</script>

<RecordsTable label="Valuation invoices" {columns} rows={invoices} keyOf={(invoice) => invoice.invoiceId} emptyMessage="No invoices raised on this project.">
	{#snippet cells(invoice)}
		<RecordsCell label="Ref">
			<span class={['font-mono', invoice.isCancelled && 'text-ink-subtle line-through']}>{invoice.reference}</span>
			{#if invoice.isManual}<Badge label="Manual" tone="neutral" />{/if}
		</RecordsCell>
		<RecordsCell label="Period" isWideOnly>{monthOf(invoice.periodMonth)}</RecordsCell>
		<RecordsCell kind="figure" label="Amount £">{moneyOf(invoice.amount)}</RecordsCell>
		<RecordsCell label="Status"><InvoiceStatusCell {invoice} /></RecordsCell>
		<RecordsCell label="Xero date" isWideOnly>{keptDateOf(invoice.xeroDate)}</RecordsCell>
		<RecordsCell kind="figure" label="Paid £" isWideOnly>{invoice.amountPaid === 0 ? nothingPaid : moneyOf(invoice.amountPaid)}</RecordsCell>
		<RecordsCell label="Report" isWideOnly>
			{#if invoice.claimId !== ''}<a href="?claim={invoice.claimId}" class="underline">Valuation report</a>{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
