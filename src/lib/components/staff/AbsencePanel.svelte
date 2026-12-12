<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import AbsenceTable from './AbsenceTable.svelte';
	import RecordAbsenceForm from './RecordAbsenceForm.svelte';
	import { absencePanelTitle, absenceSummaryInWords } from './absenceWords';
	import type { PersonAbsence } from '$lib/data/staff/absence/personAbsence';

	let { absence, refusal = '' }: { absence: PersonAbsence; refusal?: string } = $props();
</script>

<DashboardPanel title={absencePanelTitle} isPadded errorMessage={refusal}>
	<div class="flex flex-col gap-4">
		<p class="text-sm">This leave year. {absenceSummaryInWords(absence.summary)}</p>
		<AbsenceTable absences={absence.absences} canRemove={absence.canRemove} />
		{#if absence.canRecord}
			<RecordAbsenceForm fitNotes={absence.fitNotes} />
		{/if}
	</div>
</DashboardPanel>
