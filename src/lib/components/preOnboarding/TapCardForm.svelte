<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import MeetingTimeChoice from './MeetingTimeChoice.svelte';
	import TapCardScreen from './TapCardScreen.svelte';
	import TapCardSteps from './TapCardSteps.svelte';
	import { answerPresses, pressName } from '$lib/data/preOnboarding/givenAnswers';
	import { filledInBy, tapCards } from '$lib/data/preOnboarding/preOnboardingQuestions';

	let { openSlots, given, hasMeeting }: { openSlots: string[]; given: Record<string, string[]>; hasMeeting: boolean } = $props();

	const lastScreen = tapCards.length;
	let screenShown = $state(0);
	let isStepping = $state(false);

	const isLastScreenShown = $derived(!isStepping || screenShown === lastScreen);

	onMount(() => {
		isStepping = true;
	});
</script>

<form method="POST" action="?/answer" class="flex flex-col gap-6">
	{#if isStepping}<TapCardSteps bind:screenShown {lastScreen} />{/if}
	{#each tapCards as card, index (card.key)}
		<TapCardScreen {card} {given} isShown={!isStepping || screenShown === index} />
	{/each}
	<div class={['flex flex-col gap-6', !isLastScreenShown && 'hidden']}>
		<FormField label={filledInBy.label} hint="So we know whose answers these are">
			<input type="text" name={filledInBy.key} maxlength={filledInBy.longest} value={given[filledInBy.key]?.[0] ?? ''} />
		</FormField>
		{#if !hasMeeting}<MeetingTimeChoice {openSlots} {given} isRequired={false} />{/if}
		<Button type="submit" look="primary" size="large" name={pressName} value={answerPresses.send}>Send my answers</Button>
	</div>
	<Button type="submit" name={pressName} value={answerPresses.save} savingLabel="Saving…">Save and come back</Button>
</form>
