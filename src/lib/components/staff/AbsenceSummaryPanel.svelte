<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { absenceSummaryPanelTitle } from './absenceWords';
	import { daysInWords } from './leaveWords';
	import { noStaffMessage } from './staffWords';
	import type { PersonAbsenceSummary } from '$lib/data/staff/absence/personAbsence';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { StaffMember } from '$lib/data/staff/staffDetails';

	let { people, recordHref }: { people: PersonAbsenceSummary[]; recordHref: (person: StaffMember) => string } = $props();

	const columns: RecordsColumn<PersonAbsenceSummary>[] = [
		{ key: 'person', label: 'Who' },
		{ key: 'spells', label: 'Sickness spells' },
		{ key: 'days', label: 'Sickness days' },
		{ key: 'bradford', label: 'Bradford factor' },
		{ key: 'other', label: 'Other absence' }
	];
</script>

<DashboardPanel title={absenceSummaryPanelTitle}>
	<RecordsTable label={absenceSummaryPanelTitle} {columns} rows={people} keyOf={({ member }) => member.id} emptyMessage={noStaffMessage} isCardsOnPhone>
		{#snippet cells({ member, summary })}
			<RecordsCell kind="link" label="Who" href={recordHref(member)}>{member.fullName}</RecordsCell>
			<RecordsCell kind="figure" label="Sickness spells">{summary.sicknessSpells}</RecordsCell>
			<RecordsCell kind="figure" label="Sickness days">{daysInWords(summary.sicknessDays)}</RecordsCell>
			<RecordsCell kind="figure" label="Bradford factor">{summary.bradfordFactor}</RecordsCell>
			<RecordsCell kind="figure" label="Other absence">{daysInWords(summary.otherDays)}</RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
