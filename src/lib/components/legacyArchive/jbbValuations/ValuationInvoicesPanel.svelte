<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ValuationInvoicesTable from './ValuationInvoicesTable.svelte';
	import { counted } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import { invoiceTotalsOf, type ArchivedValuationInvoice } from '$lib/legacyArchives/jbb/valuations/archivedValuationInvoice';
	import { moneyOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';

	let { invoices }: { invoices: ArchivedValuationInvoice[] } = $props();

	const { awaitingApproval, paid, invoiced } = $derived(invoiceTotalsOf(invoices));
</script>

<DashboardPanel title="Valuation invoices">
	<p class="text-sm text-ink-subtle">
		{counted(invoices.length, 'invoice')}
		{#if awaitingApproval > 0}· Awaiting approval £{moneyOf(awaitingApproval)}{/if}
		· Paid £{moneyOf(paid)} · Invoiced £{moneyOf(invoiced)}
	</p>
	<ValuationInvoicesTable {invoices} />
</DashboardPanel>
