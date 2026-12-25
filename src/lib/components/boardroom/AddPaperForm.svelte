<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { boardPaperFileKinds, boardPaperLimits } from '$lib/data/boardroomPaperRules';
	import { addBoardPaper } from './addBoardPaper';

	let { itemNumber }: { itemNumber: number } = $props();

	let title = $state('');
	let note = $state('');
	let files = $state<FileList | undefined>();
	let isSaving = $state(false);
	let refusal = $state<string | null>(null);
	const noteRows = 4;
	const acceptedKinds = Object.keys(boardPaperFileKinds).join(',');

	async function add(event: SubmitEvent): Promise<void> {
		event.preventDefault();
		const [file = null] = files ?? [];
		isSaving = true;
		refusal = await addBoardPaper({ itemNumber, title, note, file });
		isSaving = false;
		if (refusal !== null) return;
		title = '';
		note = '';
		files = undefined;
		await invalidateAll();
	}
</script>

<details>
	<summary class="cursor-pointer text-sm font-medium text-ink hover:text-action">Add a paper</summary>
	<form onsubmit={add} class="mt-3 flex flex-col gap-3">
		<FormField label="What the paper is" hint="Such as Management accounts to 31 October">
			<input bind:value={title} required maxlength={boardPaperLimits.longestTitle} />
		</FormField>
		<FormField label="Write it as a note">
			<textarea bind:value={note} rows={noteRows} maxlength={boardPaperLimits.longestNote}></textarea>
		</FormField>
		<FormField label="Or choose a file">
			<input type="file" accept={acceptedKinds} bind:files />
		</FormField>
		<FormErrorNote message={refusal} />
		<div><Button type="submit" {isSaving}>Add the paper</Button></div>
	</form>
</details>
