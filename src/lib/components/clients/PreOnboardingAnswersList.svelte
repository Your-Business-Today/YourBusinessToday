<script lang="ts">
	import { preOnboardingQuestions } from '$lib/data/preOnboarding/preOnboardingQuestions';
	import type { PreOnboardingAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';

	let { answers }: { answers: PreOnboardingAnswers } = $props();

	const notAnswered = 'Not answered';
	const fields = preOnboardingQuestions.flatMap((question) => question.fields);
</script>

<dl class="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
	{#each fields as field (field.key)}
		<dt class="text-sm text-chalk-subtle">{field.label}</dt>
		<dd class="text-chalk">{answers[field.key] ?? notAnswered}</dd>
	{/each}
</dl>
