<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedHsAudit } from '$lib/legacyArchives/jbb/hs/hsAudits';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { audits }: { audits: ArchivedHsAudit[] } = $props();

	const columns: RecordsColumn<ArchivedHsAudit>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'inspected', label: 'Inspected' },
		{ key: 'type', label: 'Type', isWideOnly: true },
		{ key: 'officer', label: 'Safety officer', isWideOnly: true },
		{ key: 'manager', label: 'Site manager', isWideOnly: true },
		{ key: 'score', label: 'Score', isFigure: true },
		{ key: 'rating', label: 'Rating', isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
	const emptyMessage = 'No audits on this project yet.';
</script>

<RecordsTable label="Audits" {columns} rows={audits} keyOf={(audit) => audit.auditId} hrefOf={(audit) => audit.href} {emptyMessage}>
	{#snippet cells(audit)}
		<RecordsCell kind="link" label="Ref"><a href={audit.href} class="font-mono hover:text-negative">{audit.reference}</a></RecordsCell>
		<RecordsCell label="Inspected">{keptDateOf(audit.inspectionDate)}</RecordsCell>
		<RecordsCell label="Type" isWideOnly>{audit.typeName}</RecordsCell>
		<RecordsCell label="Safety officer" isWideOnly>{audit.safetyOfficer}</RecordsCell>
		<RecordsCell label="Site manager" isWideOnly>{audit.siteManager}</RecordsCell>
		<RecordsCell kind="figure" label="Score">{audit.scoreText}</RecordsCell>
		<RecordsCell kind="status" label="Rating" isWideOnly>
			{#if audit.rating !== null}{@const { rating } = audit}<Badge label={rating.name} tone={rating.tone} />{/if}
		</RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge label={audit.statusName} tone={audit.statusTone} /></RecordsCell>
	{/snippet}
</RecordsTable>
