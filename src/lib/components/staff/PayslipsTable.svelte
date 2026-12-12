<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { inPounds, payPeriodInWords } from './payWords';
	import { noPayslips, payslipsPanelTitle, toldInWords } from './payslipWords';
	import type { Payslip } from '$lib/data/staff/payslips/payslip';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { payslips, payslipHref }: { payslips: Payslip[]; payslipHref: (payslip: Payslip) => string } = $props();

	const columns: RecordsColumn<Payslip>[] = [
		{ key: 'period', label: 'Period' },
		{ key: 'net', label: 'Net pay' },
		{ key: 'told', label: 'Told' }
	];
</script>

<RecordsTable label={payslipsPanelTitle} {columns} rows={payslips} keyOf={(payslip) => payslip.payPeriodId} emptyMessage={noPayslips} isCardsOnPhone>
	{#snippet cells(payslip)}
		<RecordsCell kind="link" label="Period" href={payslipHref(payslip)}>{payPeriodInWords(payslip.period)}</RecordsCell>
		<RecordsCell kind="figure" label="Net pay">{inPounds(payslip.net)}</RecordsCell>
		<RecordsCell kind="status" label="Told">{toldInWords(payslip)}</RecordsCell>
	{/snippet}
</RecordsTable>
