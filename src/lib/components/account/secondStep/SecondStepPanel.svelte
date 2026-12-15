<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { dangerButtonClasses } from '$lib/components/site/formStyles';
	import { secondStepPath, type SecondStepMethod } from '$lib/data/secondStep/secondStepRules';
	import { secondStepSentence } from '$lib/data/secondStep/secondStepSentence';

	let { method, emailAddress }: { method: SecondStepMethod; emailAddress: string } = $props();

	const standing = $derived(secondStepSentence(method, emailAddress));
</script>

<div class="flex flex-wrap items-center justify-between gap-4 rounded-md border border-line bg-surface p-6">
	<div>
		<p class="font-display text-sm text-ink-subtle">Two-step sign-in</p>
		<p class="font-display text-lg">{standing}</p>
	</div>
	<form method="POST" action="{secondStepPath}?/removeSecondStep">
		<SubmitButton class={dangerButtonClasses} savingLabel="Changing…">Change two-step sign-in</SubmitButton>
	</form>
</div>
