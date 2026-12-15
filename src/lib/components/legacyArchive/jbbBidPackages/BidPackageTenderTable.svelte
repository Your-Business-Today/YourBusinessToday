<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import TenderFirm from './TenderFirm.svelte';
	import { approachToneOf } from '$lib/legacyArchives/jbb/bidPackages/bidPackageTones';
	import type { TenderListEntry } from '$lib/legacyArchives/jbb/bidPackages/bidPackageTender';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { invited }: { invited: TenderListEntry[] } = $props();

	const columns: RecordsColumn<TenderListEntry>[] = [
		{ key: 'company', label: 'Subcontractor' },
		{ key: 'trades', label: 'Trade', isWideOnly: true },
		{ key: 'added', label: 'Added', isWideOnly: true },
		{ key: 'status', label: 'Status' },
		{ key: 'approach', label: 'Latest approach' }
	];
</script>

<section class="flex flex-col gap-2">
	<h2 class="text-base font-semibold text-ink">Invited to tender</h2>
	{#if invited.length === 0}
		<p class="text-sm text-ink-subtle">No subcontractors invited yet.</p>
	{:else}
		<RecordsTable label="Invited to tender" {columns} rows={invited} keyOf={(entry) => entry.recipientId} isDense isCardsOnPhone>
			{#snippet cells(entry)}
				{@const latest = entry.latestApproach}
				<RecordsCell label="Subcontractor"><TenderFirm {entry} /></RecordsCell>
				<RecordsCell label="Trade" isWideOnly>{entry.trades || '—'}</RecordsCell>
				<RecordsCell label="Added" isWideOnly>{entry.added}</RecordsCell>
				<RecordsCell kind="status" label="Status"><Badge label={entry.status} /></RecordsCell>
				<RecordsCell kind="status" label="Latest approach"><Badge label={latest.name} tone={approachToneOf(latest)} /></RecordsCell>
			{/snippet}
		</RecordsTable>
	{/if}
</section>
