<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { ArchivedParty, PartyContact } from '$lib/legacyArchives/jbb/directory/archivedParty';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { party }: { party: ArchivedParty } = $props();

	const columns: RecordsColumn<PartyContact>[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'email', label: 'Email' },
		{ key: 'routing', label: 'Routing' }
	];
</script>

<section class="flex flex-col gap-2 px-6 py-4">
	<h3 class="text-sm font-semibold text-ink">Contacts — {party.name}</h3>
	<RecordsTable label="Contacts at {party.name}" {columns} rows={party.contacts} keyOf={(contact) => contact.contactId} isDense emptyMessage="No contacts were kept.">
		{#snippet cells(contact)}
			<RecordsCell label="Name">
				{contact.name}
				{#if contact.isPrimary}<Badge label="Primary" tone="progress" />{/if}
				{#if contact.jobTitle !== ''}<span class="block text-xs text-ink-subtle">{contact.jobTitle}</span>{/if}
			</RecordsCell>
			<RecordsCell label="Email">{contact.email}</RecordsCell>
			<RecordsCell label="Routing">{contact.routing}</RecordsCell>
		{/snippet}
	</RecordsTable>
</section>
