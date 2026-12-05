<script lang="ts">
	import CoverAskForm from './CoverAskForm.svelte';
	import CoverageAreaCell from './CoverageAreaCell.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { accountsReadPercent } from '$lib/data/coverage/coverageCounts';
	import { shownCoverageRows, toggledKeys, type CoverageRow } from '$lib/data/coverage/coverageRows';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rows }: { rows: CoverageRow[] } = $props();

	let openKeys = $state<string[]>([]);

	const shownRows = $derived(shownCoverageRows(rows, openKeys));

	const columns: RecordsColumn<CoverageRow>[] = [
		{ key: 'area', label: 'Area' },
		{ key: 'companies', label: 'Companies', isFigure: true },
		{ key: 'accountsRead', label: 'Accounts read', isFigure: true },
		{ key: 'picked', label: 'Picked', isFigure: true },
		{ key: 'lastCovered', label: 'Last covered' },
		{ key: 'ask', label: '' }
	];

	const inBritishFigures = (count: number) => count.toLocaleString('en-GB');
</script>

<RecordsTable label="Coverage by territory, district and sector" {columns} rows={shownRows} keyOf={(row) => row.key} emptyMessage="No territories yet. Name one below and give it its postcode districts.">
	{#snippet cells(row)}
		<RecordsCell kind="link">
			<CoverageAreaCell {row} isOpen={openKeys.includes(row.key)} onToggle={(key) => (openKeys = toggledKeys(openKeys, key))} />
		</RecordsCell>
		<RecordsCell kind="figure" label="Companies">{inBritishFigures(row.companyCount)}</RecordsCell>
		<RecordsCell kind="figure" label="Accounts read">{accountsReadPercent(row)}%</RecordsCell>
		<RecordsCell kind="figure" label="Picked" href={row.pickedHref ?? undefined}>{inBritishFigures(row.pickedCount)}</RecordsCell>
		<RecordsCell kind="status" label="Last covered">{row.lastCovered}</RecordsCell>
		<RecordsCell kind="actions">
			{#if row.ask !== null}
				<CoverAskForm ask={row.ask} />
			{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
