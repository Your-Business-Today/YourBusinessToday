<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import StatementLineDescription from './StatementLineDescription.svelte';
	import { moneyOf, percentOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { StatementLine } from '$lib/legacyArchives/jbb/valuations/statementLine';

	let { label, lines }: { label: string; lines: StatementLine[] } = $props();

	const notCountedMark = '—';
	const columns: RecordsColumn<StatementLine>[] = [
		{ key: 'code', label: 'Code', isWideOnly: true },
		{ key: 'description', label: 'Description' },
		{ key: 'quantity', label: 'Qty', isFigure: true, isWideOnly: true },
		{ key: 'rate', label: 'Rate £', isFigure: true, isWideOnly: true },
		{ key: 'amount', label: 'Amount £', isFigure: true },
		{ key: 'percent', label: '% Complete', isFigure: true, isWideOnly: true },
		{ key: 'claimed', label: 'Claimed £', isFigure: true }
	];
</script>

<RecordsTable {label} {columns} rows={lines} keyOf={(line) => line.key} emptyMessage="No lines.">
	{#snippet cells(line)}
		<RecordsCell label="Code" isWideOnly>
			<span class={['block font-mono', !line.isCounting && 'text-ink-subtle']}>{line.code}</span>
			{#if line.clientReference !== ''}<span class="block text-xs text-ink-subtle">{line.clientReference}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Description"><StatementLineDescription {line} /></RecordsCell>
		<RecordsCell kind="figure" label="Qty" isWideOnly>{line.quantity} {line.unit}</RecordsCell>
		<RecordsCell kind="figure" label="Rate £" isWideOnly>{moneyOf(line.rate)}</RecordsCell>
		<RecordsCell kind="figure" label="Amount £">{moneyOf(line.amount)}</RecordsCell>
		<RecordsCell kind="figure" label="% Complete" isWideOnly>{line.isCounting ? percentOf(line.percentComplete) : notCountedMark}</RecordsCell>
		<RecordsCell kind="figure" label="Claimed £">{line.isCounting ? moneyOf(line.claimed) : notCountedMark}</RecordsCell>
	{/snippet}
</RecordsTable>
