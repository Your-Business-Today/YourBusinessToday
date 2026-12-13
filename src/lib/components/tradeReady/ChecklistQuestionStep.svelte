<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import { checklistQuestions } from '$lib/data/tradeReady/checklistQuestions';
	import { questionWordingFor } from '$lib/data/tradeReady/wording/questionWording';
	import { asWidth } from '$lib/data/tradeReady/tradeReadyFormatting';

	let { stepIndex, onPick, onBack }: { stepIndex: number; onPick: (choice: string) => void; onBack: () => void } = $props();

	const context = tradeReady();
	const { questions } = $derived(context.wording);
	const question = $derived(checklistQuestions[stepIndex]);
	const wording = $derived(questionWordingFor(questions, question.id));
	const progressWidth = $derived(asWidth(stepIndex / checklistQuestions.length));
	const optionClasses = `flex min-h-12 w-full flex-col items-start justify-center rounded-md border border-line bg-surface px-4 py-3
		text-left text-base font-semibold transition hover:border-action`;
</script>

<section class="flex flex-col gap-4" aria-labelledby="question-heading">
	<p class="text-sm text-ink-subtle">{questions.questionCount(stepIndex + 1, checklistQuestions.length)}</p>
	<div class="h-2 overflow-hidden rounded-full bg-raised" aria-hidden="true">
		<div class="h-full bg-action transition-all" {@attach (bar) => bar.style.setProperty('width', progressWidth)}></div>
	</div>
	<h2 id="question-heading" class="font-display text-2xl font-medium">{wording.question}</h2>
	{#if wording.hint !== ''}<p class="text-ink-muted">{wording.hint}</p>{/if}
	<div class="flex flex-col gap-2" role="group" aria-labelledby="question-heading">
		{#each question.choices as choice (choice)}
			{@const choiceWording = wording.choices[choice]}
			<button type="button" class={optionClasses} data-choice={choice} onclick={() => onPick(choice)}>
				{choiceWording.label}
				{#if choiceWording.detail !== ''}<small class="text-sm font-normal text-ink-subtle">{choiceWording.detail}</small>{/if}
			</button>
		{/each}
	</div>
	<div><Button look="ghost" onclick={onBack}>{questions.back}</Button></div>
</section>
