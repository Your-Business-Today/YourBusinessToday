<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { confirmButtonClasses, dangerButtonClasses } from '$lib/components/site/formStyles';
	import { secondStepMethods, secondStepPath, type SecondStepMethod } from '$lib/data/secondStep/secondStepRules';

	let { method, emailAddress }: { method: SecondStepMethod | null; emailAddress: string } = $props();

	const methodNames: Record<SecondStepMethod, string> = {
		[secondStepMethods.authenticatorApp]: 'On, with an authenticator app',
		[secondStepMethods.emailedCode]: `On, with a code emailed to ${emailAddress}`
	};

	const standing = $derived(method === null ? 'Off: your password alone signs you in' : methodNames[method]);
	const setUpAddress = `${secondStepPath}?next=${encodeURIComponent('/account')}`;
</script>

<div class="flex flex-wrap items-center justify-between gap-4 rounded-md border border-line bg-surface p-6">
	<div>
		<p class="font-display text-sm text-ink-subtle">Two-step sign-in</p>
		<p class="font-display text-lg">{standing}</p>
	</div>
	{#if method === null}
		<a href={setUpAddress} class={confirmButtonClasses}>Add two-step sign-in</a>
	{:else}
		<form method="POST" action="{secondStepPath}?/removeSecondStep">
			<SubmitButton class={dangerButtonClasses} savingLabel="Removing…">Remove two-step sign-in</SubmitButton>
		</form>
	{/if}
</div>
