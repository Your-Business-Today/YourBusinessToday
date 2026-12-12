<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { engagementInWords, noStaffMessage, registerPanelTitle, serviceInWords } from './staffWords';
	import type { StaffMember } from '$lib/data/staff/staffDetails';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { people, recordHref }: { people: StaffMember[]; recordHref: (person: StaffMember) => string } = $props();

	const columns: RecordsColumn<StaffMember>[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'role', label: 'Role' },
		{ key: 'engagement', label: 'Engaged as' },
		{ key: 'service', label: 'Service' }
	];
</script>

<RecordsTable label={registerPanelTitle} {columns} rows={people} keyOf={(person) => person.id} emptyMessage={noStaffMessage} isCardsOnPhone>
	{#snippet cells(person)}
		<RecordsCell kind="link" label="Name" href={recordHref(person)}>{person.fullName}</RecordsCell>
		<RecordsCell label="Role">{person.jobTitle}</RecordsCell>
		<RecordsCell kind="status" label="Engaged as">{engagementInWords(person)}</RecordsCell>
		<RecordsCell label="Service">{serviceInWords(person)}</RecordsCell>
	{/snippet}
</RecordsTable>
