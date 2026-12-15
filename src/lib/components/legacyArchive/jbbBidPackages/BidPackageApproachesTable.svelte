<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { approachToneOf } from '$lib/legacyArchives/jbb/bidPackages/bidPackageTones';
	import type { BidPackageApproach } from '$lib/legacyArchives/jbb/bidPackages/bidPackageApproaches';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { approaches }: { approaches: BidPackageApproach[] } = $props();

	const columns: RecordsColumn<BidPackageApproach>[] = [
		{ key: 'sent', label: 'Sent' },
		{ key: 'to', label: 'To' },
		{ key: 'approach', label: 'Approach' },
		{ key: 'subject', label: 'Subject', isWideOnly: true },
		{ key: 'sentBy', label: 'By', isWideOnly: true }
	];
</script>

<section class="flex flex-col gap-2">
	<h2 class="text-base font-semibold text-ink">Approaches sent</h2>
	{#if approaches.length === 0}
		<p class="text-sm text-ink-subtle">No approaches recorded yet — each invite email sent from here is listed with its type.</p>
	{:else}
		<RecordsTable label="Approaches sent" {columns} rows={approaches} keyOf={(sent) => sent.approachId} isDense isCardsOnPhone>
			{#snippet cells(sent)}
				{@const kind = sent.approach}
				<RecordsCell label="Sent">{sent.sent}</RecordsCell>
				<RecordsCell label="To">{sent.to}</RecordsCell>
				<RecordsCell kind="status" label="Approach"><Badge label={kind.name} tone={approachToneOf(kind)} /></RecordsCell>
				<RecordsCell label="Subject" isWideOnly>{sent.subject || '—'}</RecordsCell>
				<RecordsCell label="By" isWideOnly>{sent.sentBy || '—'}</RecordsCell>
			{/snippet}
		</RecordsTable>
	{/if}
</section>
