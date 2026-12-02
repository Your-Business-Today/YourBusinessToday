<script lang="ts">
	import AnswerFieldInput from './AnswerFieldInput.svelte';
	import type { PreOnboardingQuestion } from '$lib/data/preOnboarding/preOnboardingQuestions';

	let { question, given }: { question: PreOnboardingQuestion; given: Record<string, string> } = $props();
</script>

<fieldset class="flex flex-col gap-3 border-t border-hairline pt-6">
	<legend class="mb-3 font-display text-lg text-chalk">{question.number}. {question.question}</legend>
	<div class="grid gap-3 sm:grid-cols-2">
		{#each question.fields as field (field.key)}
			<AnswerFieldInput {field} given={given[field.key] ?? ''} />
		{/each}
	</div>
</fieldset>
