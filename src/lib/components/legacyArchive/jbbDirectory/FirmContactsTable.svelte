<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptTextOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { FirmContact } from '$lib/legacyArchives/jbb/directory/firmContacts';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { contacts }: { contacts: FirmContact[] } = $props();

	const columns: RecordsColumn<FirmContact>[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'email', label: 'Email' },
		{ key: 'phone', label: 'Phone' }
	];
</script>

<RecordsTable label="Other contacts" {columns} rows={contacts} keyOf={(contact) => contact.contactId} isDense emptyMessage="No other contacts on this record.">
	{#snippet cells(contact)}
		<RecordsCell label="Name"><span class="font-medium text-ink">{keptTextOf(contact.name)}</span></RecordsCell>
		<RecordsCell label="Email">{keptTextOf(contact.email)}</RecordsCell>
		<RecordsCell label="Phone">{keptTextOf(contact.phone)}</RecordsCell>
	{/snippet}
</RecordsTable>
