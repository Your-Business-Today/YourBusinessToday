<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import ChecklistQuestionStep from '$lib/components/tradeReady/ChecklistQuestionStep.svelte';
	import ChecklistView from '$lib/components/tradeReady/ChecklistView.svelte';
	import { isAnsweredInFull } from '$lib/data/tradeReady/checklistAnswers';
	import { checklistQuestions } from '$lib/data/tradeReady/checklistQuestions';
	import { rankChecklist } from '$lib/data/tradeReady/checklistRanking';
	import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';
	import { goto } from '$app/navigation';

	const { device, rules } = tradeReady();
	let stepIndex = $state(0);
	let isAnswering = $state(false);
	const isShowingQuestions = $derived(isAnswering || !isAnsweredInFull(device.answers));
	const ranked = $derived(rankChecklist(device.answers, device.typedFigures, device.statuses, rules));
	const lastStep = checklistQuestions.length - 1;

	function pick(choice: string): void {
		const { id } = checklistQuestions[stepIndex];
		device.answer({ [id]: choice });
		if (stepIndex < lastStep) {
			stepIndex += 1;
			return;
		}
		isAnswering = false;
	}

	function goBack(): void {
		if (stepIndex > 0) {
			stepIndex -= 1;
			return;
		}
		goto(tradeReadyPaths.refundCheck);
	}

	function changeAnswers(): void {
		stepIndex = 0;
		isAnswering = true;
	}
</script>

{#if isShowingQuestions}
	<ChecklistQuestionStep {stepIndex} onPick={pick} onBack={goBack} />
{:else}
	<ChecklistView {ranked} onChangeAnswers={changeAnswers} />
{/if}
