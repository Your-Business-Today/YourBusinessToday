<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { grossTests, testResults, type GrossTest, type TestResult } from '$lib/data/tradeReady/grossStatus/grossStatusCheck';

	let { results }: { results: Record<GrossTest, TestResult> } = $props();

	const context = tradeReady();
	const { grossStatus: wording } = $derived(context.wording);
	const { tests, replies } = $derived(wording);
	const marks: Record<TestResult, string> = { pass: '✓', fail: '✗', check: '?' };
	const answers = $derived({ pass: replies.yes, fail: replies.no, check: replies.unsure });
</script>

{#each grossTests as test (test)}
	{@const result = results[test]}
	<p class={['flex items-center justify-between gap-4 border-t border-line pt-3', result === testResults.fail && 'text-negative']} data-test={test} data-result={result}>
		<span class="font-medium"><span aria-hidden="true">{marks[result]}</span> {tests[test]}</span>
		<b>{answers[result]}</b>
	</p>
{/each}
