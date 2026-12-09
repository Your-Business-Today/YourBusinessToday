<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { DocumentLimits } from '$lib/projectDocuments/documentLimits';
	import { addBrandFile } from './addBrandFile';
	import { brandFilePlatforms, brandFileSlots } from '$lib/brand/files/brandFileSlots';
	import { slotChoiceWords } from '$lib/brand/files/brandFileWords';

	const { longestTitle, longestSummary } = DocumentLimits;
	const platformsWithSlots = brandFilePlatforms.map((platform) => ({ platform, slots: brandFileSlots.filter((slot) => slot.platform === platform) }));

	let errorMessage: string | null = $state(null);
	let isAdding = $state(false);

	async function addFile(event: SubmitEvent) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		isAdding = true;
		errorMessage = await addBrandFile(form);
		isAdding = false;
		if (errorMessage !== null) return;
		form.reset();
		await invalidateAll();
	}
</script>

<DashboardPanel title="Add a brand file" isPadded>
	<form onsubmit={addFile} class="flex flex-col gap-4">
		<FormField label="Which file" hint="Each platform's file is checked against its size, types and largest weight before it is sent">
			<select name="brandSlot" required>
				{#each platformsWithSlots as group (group.platform)}
					<optgroup label={group.platform}>
						{#each group.slots as slot (slot.key)}
							<option value={slot.key}>{slotChoiceWords(slot)}</option>
						{/each}
					</optgroup>
				{/each}
			</select>
		</FormField>
		<FormField label="File">
			<input type="file" name="file" required />
		</FormField>
		<FormField label="Title" hint="The platform and file when left empty">
			<input type="text" name="title" maxlength={longestTitle} />
		</FormField>
		<FormField label="Note">
			<textarea name="summary" rows="2" maxlength={longestSummary}></textarea>
		</FormField>
		<FormErrorNote message={errorMessage} />
		<div><Button type="submit" look="primary" isSaving={isAdding} savingLabel="Adding…">Add brand file</Button></div>
	</form>
</DashboardPanel>
