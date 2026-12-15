<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedFormLink } from '$lib/legacyArchives/jbb/forms/formLinks';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { links }: { links: ArchivedFormLink[] } = $props();

	const columns: RecordsColumn<ArchivedFormLink>[] = [
		{ key: 'sent', label: 'Sent' },
		{ key: 'form', label: 'Form', isWideOnly: true },
		{ key: 'to', label: 'To' },
		{ key: 'company', label: 'Company', isWideOnly: true },
		{ key: 'by', label: 'Sent by', isWideOnly: true },
		{ key: 'opened', label: 'Opened', isWideOnly: true },
		{ key: 'back', label: 'Came back', isWideOnly: true },
		{ key: 'state', label: 'Where it got to' }
	];
	const emptyMessage = 'No one-time links were sent.';
</script>

<RecordsTable label="One-time links" {columns} rows={links} keyOf={(link) => link.linkId} {emptyMessage}>
	{#snippet cells(link)}
		<RecordsCell label="Sent">{keptDateOf(link.sentAt)}</RecordsCell>
		<RecordsCell label="Form" isWideOnly>{link.formTitle}</RecordsCell>
		<RecordsCell label="To">{keptTextOf(link.personName)}<span class="block text-xs text-ink-subtle">{link.email}</span><span class="block text-xs text-ink-subtle md:hidden">{link.formTitle}</span></RecordsCell>
		<RecordsCell label="Company" isWideOnly>{keptTextOf(link.companyName)}</RecordsCell>
		<RecordsCell label="Sent by" isWideOnly>{keptTextOf(link.sentByName)}</RecordsCell>
		<RecordsCell label="Opened" isWideOnly>{keptDateOf(link.openedAt)}</RecordsCell>
		<RecordsCell label="Came back" isWideOnly>{keptDateOf(link.usedAt)}</RecordsCell>
		{@const { state } = link}
		<RecordsCell kind="status" label="Where it got to"><Badge label={state.name} tone={state.tone} /></RecordsCell>
	{/snippet}
</RecordsTable>
