<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import ValuationDueBadge from './ValuationDueBadge.svelte';
	import { archiveHref } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import type { ArchivedProjectListing } from '$lib/legacyArchives/jbb/projects/archivedProjectsListed';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { listings }: { listings: ArchivedProjectListing[] } = $props();

	const columns: RecordsColumn<ArchivedProjectListing>[] = [
		{ key: 'reference', label: 'Reference', isWideOnly: true },
		{ key: 'name', label: 'Name' },
		{ key: 'client', label: 'Client', isWideOnly: true },
		{ key: 'entity', label: 'Entity', isWideOnly: true },
		{ key: 'stage', label: 'Stage' },
		{ key: 'nextValuation', label: 'Next valuation' }
	];

	const projectHref = (listing: ArchivedProjectListing) => archiveHref(`/projects/${listing.projectId}`);
</script>

<RecordsTable label="Projects" {columns} rows={listings} keyOf={(listing) => listing.projectId} hrefOf={projectHref} emptyMessage="The export kept no projects.">
	{#snippet cells(listing)}
		<RecordsCell label="Reference" isWideOnly><span class="font-mono">{listing.reference}</span></RecordsCell>
		<RecordsCell kind="link" label="Name"><a href={projectHref(listing)} class="hover:text-negative">{listing.name}</a></RecordsCell>
		<RecordsCell label="Client" isWideOnly>{listing.clientName}</RecordsCell>
		<RecordsCell label="Entity" isWideOnly>{listing.entity}</RecordsCell>
		<RecordsCell kind="status" label="Stage">{listing.stageName}</RecordsCell>
		<RecordsCell label="Next valuation"><ValuationDueBadge {listing} /></RecordsCell>
	{/snippet}
</RecordsTable>
