<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	let { companyNumber, onTakenOut }: { companyNumber: string; onTakenOut: () => void } = $props();

	const tracker = new FormTracker({ doneNotice: 'Picture taken out' });
</script>

<form method="POST" action="?/takeOutPicture" use:enhance={tracker.submit(onTakenOut)} class="mt-4 flex flex-col gap-2 border-t border-line pt-4">
	<input type="hidden" name="companyNumber" value={companyNumber} />
	<p class="text-xs text-ink-subtle">Without a picture the email goes as plain text alone.</p>
	<FormErrorNote message={tracker.errorMessage} />
	<div><Button type="submit" look="ghost" isSaving={tracker.isSaving} savingLabel="Taking it out…">Take the picture out</Button></div>
</form>
