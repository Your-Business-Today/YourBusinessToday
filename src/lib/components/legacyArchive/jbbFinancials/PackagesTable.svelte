<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { PackageRow } from '$lib/legacyArchives/jbb/financials/reconciliationPackages';

	let { packages }: { packages: PackageRow[] } = $props();

	const dash = '—';
	const columns: RecordsColumn<PackageRow>[] = [
		{ key: 'package', label: 'Package' },
		{ key: 'sales', label: 'Sales Value', isFigure: true },
		{ key: 'claimed', label: 'Claimed', isFigure: true, isWideOnly: true },
		{ key: 'target', label: 'Target Cost', isFigure: true, isWideOnly: true },
		{ key: 'woCommitted', label: 'WO Committed', isFigure: true, isWideOnly: true },
		{ key: 'invoiced', label: 'Invoiced', isFigure: true, isWideOnly: true },
		{ key: 'drawdown', label: 'Drawdown', isFigure: true, isWideOnly: true },
		{ key: 'margin', label: 'Margin / P&L', isFigure: true }
	];
	const signedTone = (amount: number) => (amount === 0 ? 'plain' : amount > 0 ? 'positive' : 'negative');
	const drawdownTone = (row: PackageRow) => (row.isLocked || row.drawdown >= 0 ? 'plain' : 'negative');
	const summaryOf = (row: PackageRow) =>
		`${row.workOrderCount} WO · ${row.salesLineCount} lines${row.costLineCount > 0 ? ` · ${row.costLineCount} invoices` : ''}`;
</script>

<RecordsTable label="Reconciliation packages" {columns} rows={packages} keyOf={(row) => row.id} isCardsOnPhone isDense emptyMessage="No packages yet.">
	{#snippet cells(row)}
		<RecordsCell label="Package">
			<span class="block font-semibold">{row.name}</span>
			<span class="block text-xs text-ink-subtle">{summaryOf(row)}</span>
			{#if row.isLocked}<Badge label="Locked" tone="neutral" />{/if}
		</RecordsCell>
		<RecordsCell kind="figure" label="Sales Value">{poundsOf(row.sales)}</RecordsCell>
		<RecordsCell kind="figure" label="Claimed" isWideOnly>{poundsOf(row.claimed)}</RecordsCell>
		<RecordsCell kind="figure" label="Target Cost" isWideOnly>{poundsOf(row.target)}</RecordsCell>
		<RecordsCell kind="figure" label="WO Committed" isWideOnly>{poundsOf(row.woCommitted)}</RecordsCell>
		<RecordsCell kind="figure" label="Invoiced" isWideOnly>{poundsOf(row.invoiced)}</RecordsCell>
		<RecordsCell kind="figure" label="Drawdown" isWideOnly tone={drawdownTone(row)}>
			<span class={!row.isLocked && row.drawdown === 0 ? 'text-ink-subtle' : ''}>{row.isLocked ? dash : poundsOf(row.drawdown)}</span>
		</RecordsCell>
		<RecordsCell kind="figure" label="Margin / P&L" tone={row.isLocked ? signedTone(row.profitLoss) : 'plain'}>
			{poundsOf(row.isLocked ? row.profitLoss : row.margin)}
		</RecordsCell>
	{/snippet}
</RecordsTable>
