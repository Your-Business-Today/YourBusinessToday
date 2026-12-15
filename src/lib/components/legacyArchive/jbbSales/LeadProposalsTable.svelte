<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf, keptPoundsOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { proposalOutcomeOf, type ArchivedProposal } from '$lib/legacyArchives/jbb/sales/archivedProposal';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { proposals }: { proposals: ArchivedProposal[] } = $props();

	const columns: RecordsColumn<ArchivedProposal>[] = [
		{ key: 'version', label: 'Version' },
		{ key: 'title', label: 'Title' },
		{ key: 'price', label: 'Base price', isFigure: true },
		{ key: 'sent', label: 'Sent', isWideOnly: true },
		{ key: 'outcome', label: 'Outcome', isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
</script>

<RecordsTable label="Proposals" {columns} rows={proposals} keyOf={(proposal) => proposal.proposalId} emptyMessage="No proposals yet">
	{#snippet cells(proposal)}
		<RecordsCell label="Version">v{proposal.version}</RecordsCell>
		<RecordsCell label="Title">{proposal.title}</RecordsCell>
		<RecordsCell kind="figure" label="Base price">{keptPoundsOf(proposal.basePrice)}</RecordsCell>
		<RecordsCell label="Sent" isWideOnly>{keptDateOf(proposal.sentAt)}</RecordsCell>
		<RecordsCell label="Outcome" isWideOnly>{proposalOutcomeOf(proposal)}</RecordsCell>
		<RecordsCell label="Status">{proposal.statusName}</RecordsCell>
	{/snippet}
</RecordsTable>
