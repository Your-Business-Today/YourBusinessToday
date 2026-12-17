<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ReadVatBalancesForm from './ReadVatBalancesForm.svelte';
	import VatLiabilitiesTable from './VatLiabilitiesTable.svelte';
	import VatPaymentsTable from './VatPaymentsTable.svelte';
	import type { VatBalances } from '$lib/data/books/hmrc/vatBalance';

	let { balances }: { balances: VatBalances } = $props();

	const { liabilities, payments } = $derived(balances);
</script>

<DashboardPanel title="Owed and paid with HMRC" count={liabilities.length}>
	<ReadVatBalancesForm />
	<VatLiabilitiesTable {liabilities} />
	<VatPaymentsTable {payments} />
</DashboardPanel>
