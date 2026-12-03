<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { addFile, addText, type AddAnythingActions } from './addAnything';
	import { contextFileTypes, contextLimits } from '$lib/data/prospectContext/contextRules';

	let { actions }: { actions: AddAnythingActions } = $props();

	let text = $state('');
	let files = $state<FileList | undefined>();
	let isSaving = $state(false);
	let message = $state<string | null>(null);
	const noteRows = 3;

	async function add(event: SubmitEvent): Promise<void> {
		event.preventDefault();
		const [file] = files ?? [];
		isSaving = true;
		const outcome = file === undefined ? await addText(actions, text) : await addFile(actions, file, text);
		isSaving = false;
		message = outcome.message;
		if (!outcome.isKept) return;
		text = '';
		files = undefined;
		await invalidateAll();
	}
</script>

<form onsubmit={add} class="flex flex-col gap-3">
	<FormField label="Add anything" hint="Paste a link, type a note or drop a picture or PDF. A link is kept as a link and never fetched.">
		<textarea bind:value={text} rows={noteRows} maxlength={contextLimits.longestBody} placeholder="A link, a note, who they know…"></textarea>
	</FormField>
	<FormField label="File">
		<input type="file" accept={contextFileTypes.join(',')} bind:files />
	</FormField>
	<div><Button type="submit" look="primary" {isSaving} savingLabel="Keeping…">Keep it</Button></div>
	<FormErrorNote {message} />
</form>
