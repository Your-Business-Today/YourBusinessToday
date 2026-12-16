<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { firmHrefOf, type ArchivedFirm } from '$lib/legacyArchives/jbb/directory/archivedFirm';
	import { statusLabelOf, statusToneOf, type ComplianceStatus } from '$lib/legacyArchives/jbb/compliance/complianceStanding';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	type FirmRow = { firm: ArchivedFirm; standing: ComplianceStatus };

	let { rows }: { rows: FirmRow[] } = $props();

	const columns: RecordsColumn<FirmRow>[] = [
		{ key: 'company', label: 'Company' },
		{ key: 'type', label: 'Type' },
		{ key: 'trade', label: 'Trade', isWideOnly: true },
		{ key: 'contact', label: 'Primary contact', isWideOnly: true },
		{ key: 'location', label: 'Location', isWideOnly: true },
		{ key: 'compliance', label: 'Compliance' }
	];
	const hrefOf = ({ firm }: FirmRow) => firmHrefOf(firm.firmId);
</script>

<RecordsTable label="Companies" {columns} {rows} keyOf={({ firm }) => firm.firmId} {hrefOf} emptyMessage="No companies match.">
	{#snippet cells({ firm, standing })}
		<RecordsCell kind="link" label="Company"><a href={firmHrefOf(firm.firmId)} class="font-medium hover:text-negative">{firm.name}</a></RecordsCell>
		<RecordsCell label="Type"><Badge label={firm.categoryName} /></RecordsCell>
		<RecordsCell label="Trade" isWideOnly>
			<span class="flex flex-wrap gap-1">{#each firm.trades as trade (trade)}<Badge label={trade} />{/each}</span>
		</RecordsCell>
		<RecordsCell label="Primary contact" isWideOnly>
			{firm.contactName}
			{#if firm.contactEmail !== ''}<span class="block text-xs text-ink-subtle">{firm.contactEmail}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Location" isWideOnly>{firm.location}</RecordsCell>
		<RecordsCell kind="status" label="Compliance"><Badge label={statusLabelOf(standing)} tone={statusToneOf(standing)} /></RecordsCell>
	{/snippet}
</RecordsTable>
