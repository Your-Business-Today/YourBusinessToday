<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { noPayPeriods, payPeriodInWords, payPeriodsPanelTitle, payStandingInWords } from './payWords';
	import type { PayPeriodListed } from '$lib/server/staff/pay/readPayPeriods';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { periods, periodHref }: { periods: PayPeriodListed[]; periodHref: (period: PayPeriodListed) => string } = $props();

	const columns: RecordsColumn<PayPeriodListed>[] = [
		{ key: 'period', label: 'Period' },
		{ key: 'standing', label: 'Standing' },
		{ key: 'versions', label: 'Filings' }
	];
</script>

<RecordsTable label={payPeriodsPanelTitle} {columns} rows={periods} keyOf={(period) => period.id} emptyMessage={noPayPeriods} isCardsOnPhone>
	{#snippet cells(period)}
		<RecordsCell kind="link" label="Period" href={periodHref(period)}>{payPeriodInWords(period)}</RecordsCell>
		<RecordsCell kind="status" label="Standing">{payStandingInWords(period.standing)}</RecordsCell>
		<RecordsCell kind="figure" label="Filings">{period.versionCount}</RecordsCell>
	{/snippet}
</RecordsTable>
