<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedFormPack } from '$lib/legacyArchives/jbb/forms/formLinks';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { packs }: { packs: ArchivedFormPack[] } = $props();

	const columns: RecordsColumn<ArchivedFormPack>[] = [
		{ key: 'sent', label: 'Sent' },
		{ key: 'to', label: 'New starter' },
		{ key: 'as', label: 'Engaged as', isWideOnly: true },
		{ key: 'by', label: 'Sent by', isWideOnly: true },
		{ key: 'opened', label: 'Opened', isWideOnly: true },
		{ key: 'done', label: 'Completed', isWideOnly: true },
		{ key: 'chased', label: 'Chased', isWideOnly: true },
		{ key: 'state', label: 'Where it got to' }
	];
	const emptyMessage = 'No new starter packs were sent.';
</script>

<RecordsTable label="New starter packs" {columns} rows={packs} keyOf={(pack) => pack.packId} {emptyMessage}>
	{#snippet cells(pack)}
		<RecordsCell label="Sent">{keptDateOf(pack.sentAt)}</RecordsCell>
		<RecordsCell label="New starter">{keptTextOf(pack.personName)}<span class="block text-xs text-ink-subtle">{pack.email}</span></RecordsCell>
		<RecordsCell label="Engaged as" isWideOnly>{keptTextOf(pack.engagedAs)}</RecordsCell>
		<RecordsCell label="Sent by" isWideOnly>{keptTextOf(pack.sentByName)}</RecordsCell>
		<RecordsCell label="Opened" isWideOnly>{keptDateOf(pack.openedAt)}</RecordsCell>
		<RecordsCell label="Completed" isWideOnly>{keptDateOf(pack.completedAt)}</RecordsCell>
		<RecordsCell label="Chased" isWideOnly>{keptTextOf(pack.chaseCount)}</RecordsCell>
		{@const { state } = pack}
		<RecordsCell kind="status" label="Where it got to"><Badge label={state.name} tone={state.tone} /></RecordsCell>
	{/snippet}
</RecordsTable>
