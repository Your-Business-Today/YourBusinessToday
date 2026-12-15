<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { invalidateAll } from '$app/navigation';
	import { clientExportWords as words } from '$lib/data/clientExport/clientExportWords';
	import { sendClientExport } from './sendClientExport';

	let formRound = $state(0);
	let isSending = $state(false);
	let hasSent = $state(false);
	let errorMessage = $state<string | null>(null);

	async function sendFile(event: SubmitEvent) {
		event.preventDefault();
		isSending = true;
		try {
			errorMessage = await sendClientExport(event.currentTarget as HTMLFormElement);
			hasSent = errorMessage === null;
			if (hasSent) formRound += 1;
			await invalidateAll();
		} finally {
			isSending = false;
		}
	}
</script>

{#key formRound}
	<form onsubmit={sendFile} class="flex flex-col gap-4 px-4 py-4 md:flex-row md:items-end">
		<FormField label="File" class="md:flex-1">
			<input type="file" name="file" required />
		</FormField>
		<Button type="submit" look="primary" disabled={isSending}>{isSending ? words.sending : words.send}</Button>
	</form>
{/key}
<FormErrorNote message={errorMessage} />
{#if hasSent}
	<p class="px-4 pb-4 text-sm text-ink-muted" role="status">{words.sent}</p>
{/if}
