<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { longestSendingBackReason } from '$lib/data/books/approvals/approvalDecisions';
	import BooksPressButton from './BooksPressButton.svelte';

	/** The two presses an approver has on a record: approve it as it stands, or send it back (or hold it) with the reason. */
	type DecisionActions = { approve: string; sendBack: string };

	/** What the second press is called, the words over its reason and while it saves. */
	type DeclineWords = { label: string; hint: string; button: string; saving: string };

	const sendingBackWords: DeclineWords = {
		label: 'Or send it back',
		hint: 'Say what must change; the person who drafted it reads this.',
		button: 'Send it back',
		saving: 'Sending back…'
	};

	let {
		actions,
		fields,
		decline = sendingBackWords
	}: { actions: DecisionActions; fields: Record<string, string>; decline?: DeclineWords } = $props();

	const sendingBack = new FormTracker();
</script>

<div class="flex flex-col gap-3">
	<BooksPressButton action={actions.approve} {fields} look="primary" savingLabel="Approving…">Approve it</BooksPressButton>
	<form method="POST" action={actions.sendBack} use:enhance={sendingBack.submit()} class="flex flex-col gap-2">
		{#each Object.entries(fields) as [fieldName, fieldValue] (fieldName)}
			<input type="hidden" name={fieldName} value={fieldValue} />
		{/each}
		<FormField label={decline.label} hint={decline.hint}>
			<textarea name="reason" required maxlength={longestSendingBackReason} rows="2"></textarea>
		</FormField>
		<FormErrorNote message={sendingBack.errorMessage} />
		<div><Button type="submit" isSaving={sendingBack.isSaving} isSaved={sendingBack.isSaved} savingLabel={decline.saving}>{decline.button}</Button></div>
	</form>
</div>
