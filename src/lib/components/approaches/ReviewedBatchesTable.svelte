<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { batchOutcomes } from '$lib/data/approaches/approachRules';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { ApproachBatch } from '$lib/data/approaches/approach';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { batches }: { batches: ApproachBatch[] } = $props();

	const columns: RecordsColumn<ApproachBatch>[] = [
		{ key: 'opened', label: 'Opened' },
		{ key: 'outcome', label: 'Review' },
		{ key: 'reviewed', label: 'Reviewed' }
	];

	function outcomeLabel(batch: ApproachBatch): string {
		if (batch.isSentAutomatically) return 'Sent automatically';
		return batch.outcome === batchOutcomes.approved ? 'Approved' : 'Rejected';
	}
</script>

<RecordsTable label="Batches reviewed" {columns} rows={batches} keyOf={(batch) => batch.id} emptyMessage="No batch has been reviewed yet.">
	{#snippet cells(batch)}
		<RecordsCell>{formatUkDateTime(batch.openedAt)}</RecordsCell>
		<RecordsCell><Badge label={outcomeLabel(batch)} tone={batch.outcome === batchOutcomes.approved ? 'positive' : 'neutral'} /></RecordsCell>
		<RecordsCell>{batch.reviewedAt === null ? '' : formatUkDateTime(batch.reviewedAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
