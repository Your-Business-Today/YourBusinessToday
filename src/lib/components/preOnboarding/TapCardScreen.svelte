<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import TapChoiceRow from './TapChoiceRow.svelte';
	import { notSure } from '$lib/data/preOnboarding/tapCardChoices';
	import type { TapCard } from '$lib/data/preOnboarding/preOnboardingQuestions';

	let { card, given, isShown }: { card: TapCard; given: Record<string, string[]>; isShown: boolean } = $props();

	const picked = $derived(given[card.key] ?? []);
	const choices = $derived([...card.choices, notSure]);
	const howToAnswer = $derived(card.isMultiple ? 'Tick all that apply.' : 'Pick one.');
</script>

<fieldset class={['flex flex-col gap-3', !isShown && 'hidden']}>
	<legend class="mb-1 font-display text-xl text-ink">{card.question}</legend>
	<p class="text-sm text-ink-subtle">{howToAnswer}</p>
	{#each choices as choice (choice)}
		<TapChoiceRow name={card.key} {choice} isMultiple={card.isMultiple} isChecked={picked.includes(choice)} />
	{/each}
	{#if card.typedBox !== null}
		<FormField label={card.typedBox.label} hint="Optional">
			<input type="text" name={card.typedBox.key} maxlength={card.typedBox.longest} value={given[card.typedBox.key]?.[0] ?? ''} />
		</FormField>
	{/if}
</fieldset>
