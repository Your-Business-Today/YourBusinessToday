<script lang="ts">
	import SecondStepCodeField from './SecondStepCodeField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { primaryButtonClasses, quietButtonClasses } from '$lib/components/site/formStyles';

	let { isEmailed, emailAddress, next }: { isEmailed: boolean; emailAddress: string; next: string } = $props();

	const instruction = $derived(
		isEmailed ? `Type the code we email to ${emailAddress}.` : 'Type the code your authenticator app shows.'
	);
</script>

<form method="POST" action="?/proveCode" class="flex flex-col gap-4">
	<p class="text-ink-muted">{instruction}</p>
	<input type="hidden" name="next" value={next} />
	<SecondStepCodeField />
	<SubmitButton class={primaryButtonClasses} savingLabel="Checking…">Continue</SubmitButton>
</form>
{#if isEmailed}
	<form method="POST" action="?/emailCode">
		<SubmitButton class={quietButtonClasses} savingLabel="Sending…">Email me a code</SubmitButton>
	</form>
{/if}
