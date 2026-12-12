<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { invalidateAll } from '$app/navigation';
	import { addStaffDocument } from './addStaffDocument';
	import { staffDocumentKindLabels, staffDocumentKinds, staffDocumentTypes, staffLimits as limits } from '$lib/data/staff/staffRules';

	let formRound = $state(0);
	let isSaving = $state(false);
	let errorMessage = $state<string | null>(null);

	async function keepDocument(event: SubmitEvent) {
		event.preventDefault();
		isSaving = true;
		try {
			errorMessage = await addStaffDocument(event.currentTarget as HTMLFormElement);
			if (errorMessage === null) formRound += 1;
			await invalidateAll();
		} finally {
			isSaving = false;
		}
	}
</script>

{#key formRound}
	<form onsubmit={keepDocument} class="flex flex-col gap-4 border-t border-line px-6 py-4 md:flex-row md:items-end">
		<FormField label="Kind">
			<select name="kind" required>
				{#each staffDocumentKinds as kind (kind)}
					<option value={kind}>{staffDocumentKindLabels[kind]}</option>
				{/each}
			</select>
		</FormField>
		<FormField label="Called" class="md:flex-1">
			<input name="title" maxlength={limits.documentTitle} required />
		</FormField>
		<FormField label="File">
			<input type="file" name="file" accept={staffDocumentTypes.join(',')} required />
		</FormField>
		<Button type="submit" look="primary" disabled={isSaving}>Keep it</Button>
	</form>
	<FormErrorNote message={errorMessage} />
{/key}
