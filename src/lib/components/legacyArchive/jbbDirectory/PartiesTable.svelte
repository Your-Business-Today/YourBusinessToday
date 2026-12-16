<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptTextOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { ArchivedParty } from '$lib/legacyArchives/jbb/directory/archivedParty';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { parties, nameLabel, contactLabel }: { parties: ArchivedParty[]; nameLabel: string; contactLabel: string } = $props();

	const columns: RecordsColumn<ArchivedParty>[] = $derived([
		{ key: 'name', label: nameLabel },
		{ key: 'contact', label: contactLabel },
		{ key: 'email', label: 'Contact email', isWideOnly: true }
	]);
</script>

<RecordsTable label={nameLabel} {columns} rows={parties} keyOf={(party) => party.partyId} emptyMessage="None were kept.">
	{#snippet cells(party)}
		<RecordsCell label={nameLabel}><span class="font-medium text-ink">{party.name}</span></RecordsCell>
		<RecordsCell label={contactLabel}>{keptTextOf(party.contactName)}</RecordsCell>
		<RecordsCell label="Contact email" isWideOnly>{keptTextOf(party.contactEmail)}</RecordsCell>
	{/snippet}
</RecordsTable>
