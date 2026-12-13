<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { contactRoleNames, contactRoutingNames } from '$lib/legacyArchives/jbb/projects/correspondenceWords';
	import { wordsFor } from '$lib/legacyArchives/jbb/projects/archivedProjectWords';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	type Contact = Record<string, string>;

	let { contacts }: { contacts: Contact[] } = $props();

	const columns: RecordsColumn<Contact>[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'email', label: 'Email' },
		{ key: 'organisation', label: 'Organisation', isWideOnly: true },
		{ key: 'role', label: 'Role' },
		{ key: 'routing', label: 'Routing' }
	];
</script>

<RecordsTable label="Project contacts" {columns} rows={contacts} keyOf={(contact) => contact.ContactId} emptyMessage="The project kept no contacts of its own.">
	{#snippet cells(contact)}
		<RecordsCell label="Name">{contact.Name}</RecordsCell>
		<RecordsCell label="Email">{contact.Email}</RecordsCell>
		<RecordsCell label="Organisation" isWideOnly>{contact.Organisation}</RecordsCell>
		<RecordsCell label="Role">{wordsFor(contactRoleNames, contact.Role ?? '')}</RecordsCell>
		<RecordsCell label="Routing">{wordsFor(contactRoutingNames, contact.Routing ?? '')}</RecordsCell>
	{/snippet}
</RecordsTable>
