<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { absenceDaysInWords, absencePanelTitle, evidenceInWords, noAbsence } from './absenceWords';
	import { daysInWords } from './leaveWords';
	import { absenceKindLabels, absenceLimits } from '$lib/data/staff/absence/absenceRules';
	import type { StaffAbsence } from '$lib/data/staff/absence/staffAbsence';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { absences, canRemove }: { absences: StaffAbsence[]; canRemove: boolean } = $props();

	const columns: RecordsColumn<StaffAbsence>[] = [
		{ key: 'kind', label: 'Kind' },
		{ key: 'days', label: 'Days away' },
		{ key: 'counted', label: 'Working days' },
		{ key: 'evidence', label: 'Evidence' },
		{ key: 'moves', label: '' }
	];
</script>

<RecordsTable label={absencePanelTitle} {columns} rows={absences} keyOf={(absence) => absence.id} emptyMessage={noAbsence} isCardsOnPhone>
	{#snippet cells(absence)}
		<RecordsCell kind="status" label="Kind">{absenceKindLabels[absence.kind]}</RecordsCell>
		<RecordsCell label="Days away">{absenceDaysInWords(absence)}</RecordsCell>
		<RecordsCell kind="figure" label="Working days">{daysInWords(absence.daysCounted)}</RecordsCell>
		<RecordsCell label="Evidence">{evidenceInWords(absence)}</RecordsCell>
		<RecordsCell kind="actions">
			{#if canRemove}
				<form method="POST" action="?/removeAbsence" class="flex flex-wrap items-center gap-2">
					<input type="hidden" name="absenceId" value={absence.id} />
					<input name="reason" required maxlength={absenceLimits.reason} placeholder="Why it comes off" aria-label="Why it comes off" />
					<Button type="submit" isDestructive>Take off the record</Button>
				</form>
			{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
