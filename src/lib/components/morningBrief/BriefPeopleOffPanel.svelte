<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
	import { briefWords } from './morningBriefWords';
	import type { BriefPersonOff } from '$lib/data/morningBrief/morningBrief';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { people }: { people: BriefPersonOff[] } = $props();

	const columns: RecordsColumn<BriefPersonOff>[] = [{ key: 'name', label: 'Name', sortValue: (person) => person.fullName }];
</script>

<DashboardPanel title={briefHeadings.peopleOff} count={people.length}>
	<RecordsTable label={briefHeadings.peopleOff} {columns} rows={people} keyOf={(person) => person.staffMemberId} emptyMessage={briefWords.nobodyOff} isDense>
		{#snippet cells(person)}
			<RecordsCell label="Name">{person.fullName}</RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
