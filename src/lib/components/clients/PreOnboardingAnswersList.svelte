<script lang="ts">
	import { answerLinesOf } from '$lib/data/preOnboarding/answerWords';
	import type { PreOnboardingAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';

	let { answers }: { answers: PreOnboardingAnswers } = $props();

	const lines = $derived(answerLinesOf(answers));
</script>

<h3 class="mt-4 text-sm font-semibold text-ink-subtle">Lead answers, unverified</h3>
<dl class="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
	{#each lines as line (line.question)}
		<dt class="text-sm text-ink-subtle">{line.question}</dt>
		<dd class="text-ink">{line.said}</dd>
	{/each}
</dl>
