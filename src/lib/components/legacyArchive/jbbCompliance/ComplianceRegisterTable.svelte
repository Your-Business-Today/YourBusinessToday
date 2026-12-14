<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import ComplianceCompanyCell from './ComplianceCompanyCell.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { photoHrefOf } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
	import { statusLabelOf, statusToneOf } from '$lib/legacyArchives/jbb/compliance/complianceStanding';
	import type { ComplianceRow } from '$lib/legacyArchives/jbb/compliance/complianceRow';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rows }: { rows: ComplianceRow[] } = $props();

	const tradesOf = (row: ComplianceRow) => {
		const { company } = row;
		return company.trades;
	};

	const columns: RecordsColumn<ComplianceRow>[] = [
		{ key: 'company', label: 'Company' },
		{ key: 'trade', label: 'Trade', isWideOnly: true },
		{ key: 'document', label: 'Document' },
		{ key: 'expires', label: 'Expires', isWideOnly: true },
		{ key: 'cover', label: 'PL cover', isFigure: true, isWideOnly: true },
		{ key: 'standing', label: 'Compliance' }
	];
</script>

<RecordsTable label="Compliance register" {columns} {rows} keyOf={(row) => row.key} emptyMessage="No companies in the directory.">
	{#snippet cells(row)}
		<RecordsCell label="Company"><ComplianceCompanyCell company={row.company} /></RecordsCell>
		<RecordsCell label="Trade" isWideOnly>{tradesOf(row)}</RecordsCell>
		<RecordsCell label="Document">
			{@const href = photoHrefOf(row.fileId)}
			{#if href !== null}<a {href} target="_blank" rel="noopener" class="underline" title={row.fileName}>{row.documentKind}</a>{/if}
			{#if href === null}{row.documentKind}{/if}
		</RecordsCell>
		<RecordsCell label="Expires" isWideOnly>{keptDateOf(row.expiresOn)}</RecordsCell>
		<RecordsCell kind="figure" label="PL cover" isWideOnly>
			<span class={row.isBelowPublicLiability ? 'text-caution' : ''}>{row.publicLiabilityCover}</span>
		</RecordsCell>
		<RecordsCell label="Compliance"><Badge label={statusLabelOf(row.status)} tone={statusToneOf(row.status)} /></RecordsCell>
	{/snippet}
</RecordsTable>
