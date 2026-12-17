<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import { questionCount, tapCards } from '$lib/data/preOnboarding/preOnboardingQuestions';

	let { screenShown = $bindable(), lastScreen }: { screenShown: number; lastScreen: number } = $props();

	const percent = 100;
	const firstScreen = 0;

	const card = $derived(tapCards[screenShown]);
	const progressWords = $derived(card === undefined ? 'Last step' : `Question ${card.number} of ${questionCount}`);
	const progressPercent = $derived((screenShown / lastScreen) * percent);
	const isFirst = $derived(screenShown === firstScreen);
	const isLast = $derived(screenShown === lastScreen);

	function stepBack() {
		screenShown -= 1;
	}

	function stepOn() {
		screenShown += 1;
	}
</script>

<div class="flex flex-col gap-2">
	<p class="text-sm text-ink-subtle">{progressWords}</p>
	<progress class="h-2 w-full accent-action" max={percent} value={progressPercent}>{progressWords}</progress>
	<div class="flex justify-between gap-3">
		<Button onclick={stepBack} disabled={isFirst}>Back</Button>
		<Button look="primary" onclick={stepOn} disabled={isLast}>Next</Button>
	</div>
</div>
