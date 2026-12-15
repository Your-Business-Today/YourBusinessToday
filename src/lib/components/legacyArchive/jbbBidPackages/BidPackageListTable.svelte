<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { bidPackageHrefOf } from '$lib/legacyArchives/jbb/bidPackages/bidPackageLinks';
	import type { BidPackageListing } from '$lib/legacyArchives/jbb/bidPackages/bidPackageList';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { projectId, listings }: { projectId: string; listings: BidPackageListing[] } = $props();

	const columns: RecordsColumn<BidPackageListing>[] = [
		{ key: 'title', label: 'Package' },
		{ key: 'trade', label: 'Trade' },
		{ key: 'status', label: 'Status' },
		{ key: 'firms', label: 'Firms approached', isWideOnly: true },
		{ key: 'created', label: 'Created' }
	];
</script>

{#if listings.length === 0}
	<p class="text-sm text-ink-subtle">No bid package invites yet.</p>
{:else}
	<RecordsTable label="Bid package invites" {columns} rows={listings} keyOf={(listing) => listing.bidPackageId} isCardsOnPhone>
		{#snippet cells(listing)}
			<RecordsCell kind="link" label="Package" href={bidPackageHrefOf(projectId, listing.bidPackageId)}>
				<span class:opacity-60={listing.isClosed}>{listing.title || listing.reference}</span>
			</RecordsCell>
			<RecordsCell label="Trade">{listing.trade || '—'}</RecordsCell>
			<RecordsCell kind="status" label="Status"><Badge label={listing.status} /></RecordsCell>
			<RecordsCell label="Firms approached" isWideOnly>{listing.firmsApproached || '—'}</RecordsCell>
			<RecordsCell label="Created">{listing.created}</RecordsCell>
		{/snippet}
	</RecordsTable>
{/if}
