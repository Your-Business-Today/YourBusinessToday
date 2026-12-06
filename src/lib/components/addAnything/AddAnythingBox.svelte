<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { addFile, addText, type AddAnythingActions } from './addAnything';
	import { fileCarriedBy } from './pastedFile';
	import { contextFileTypes, contextLimits } from '$lib/data/prospectContext/contextRules';

	let { actions }: { actions: AddAnythingActions } = $props();

	let text = $state('');
	let files = $state<FileList | undefined>();
	let carried = $state<File | null>(null);
	let isSaving = $state(false);
	let message = $state<string | null>(null);
	const noteRows = 3;

	async function add(event: SubmitEvent): Promise<void> {
		event.preventDefault();
		const [chosen] = files ?? [];
		const file = carried ?? chosen;
		isSaving = true;
		const outcome = file === undefined ? await addText(actions, text) : await addFile(actions, file, text);
		isSaving = false;
		message = outcome.message;
		if (!outcome.isKept) return;
		text = '';
		files = undefined;
		carried = null;
		await invalidateAll();
	}

	function takeCarriedFile(event: ClipboardEvent | DragEvent): void {
		const transfer = 'clipboardData' in event ? event.clipboardData : event.dataTransfer;
		const file = fileCarriedBy(transfer);
		if (file === null) return;
		event.preventDefault();
		carried = file;
	}
</script>

<form onsubmit={add} ondragover={(event) => event.preventDefault()} ondrop={takeCarriedFile} class="flex flex-col gap-3">
	<FormField label="Add anything" hint="Paste a link, type a note, or paste or drop a screenshot or PDF. A link is kept as a link and never fetched.">
		<textarea onpaste={takeCarriedFile} bind:value={text} rows={noteRows} maxlength={contextLimits.longestBody} placeholder="A link, a note, who they know…"></textarea>
	</FormField>
	{#if carried !== null}
		<p class="flex items-center gap-3 text-sm text-ink-muted">
			Screenshot ready: {carried.name}
			<button type="button" onclick={() => (carried = null)} class="text-xs text-ink-subtle hover:text-negative">Remove</button>
		</p>
	{/if}
	<FormField label="Or choose a file">
		<input type="file" accept={contextFileTypes.join(',')} bind:files />
	</FormField>
	<div><Button type="submit" look="primary" {isSaving} savingLabel="Keeping…">Keep it</Button></div>
	<FormErrorNote {message} />
</form>
