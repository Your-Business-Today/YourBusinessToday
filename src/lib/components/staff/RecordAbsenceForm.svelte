<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { absenceKindLabels, absenceKinds, absenceLimits } from '$lib/data/staff/absence/absenceRules';
	import type { StaffDocument } from '$lib/data/staff/staffDocument';

	let { fitNotes }: { fitNotes: StaffDocument[] } = $props();

	const fitNoteHint = `Sickness past ${absenceLimits.longestSelfCertifiedDays} days needs its fit note, added under Documents first`;
</script>

<form method="POST" action="?/recordAbsence" class="grid gap-4 md:grid-cols-2">
	<FormField label="Kind of absence" hint="Never a medical reason">
		<select name="kind" required>
			{#each absenceKinds as kind (kind)}
				<option value={kind}>{absenceKindLabels[kind]}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Fit note" hint={fitNoteHint}>
		<select name="fitNoteDocumentId">
			<option value="">None</option>
			{#each fitNotes as fitNote (fitNote.id)}
				<option value={fitNote.id}>{fitNote.title}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="First day away">
		<input type="date" name="firstDay" required />
	</FormField>
	<FormField label="Last day away" hint="The same day for one day">
		<input type="date" name="lastDay" required />
	</FormField>
	<label class="flex items-center gap-2 text-sm">
		<input type="checkbox" name="isSelfCertified" />
		Self-certified sickness
	</label>
	<div><Button type="submit" look="primary">Record the absence</Button></div>
</form>
