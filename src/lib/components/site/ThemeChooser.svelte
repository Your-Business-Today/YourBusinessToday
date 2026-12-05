<script lang="ts">
	import { onMount } from 'svelte';
	import ThemeChoiceDot from './ThemeChoiceDot.svelte';
	import { chooseTheme, readChosenTheme } from '$lib/client/chosenTheme';
	import { ThemeChoices, themeChoiceLabels, type ThemeChoice } from '$lib/theme/themeChoice';

	const choices = Object.values(ThemeChoices);
	const labelId = $props.id();

	let chosen = $state<ThemeChoice>(ThemeChoices.light);

	onMount(() => (chosen = readChosenTheme()));

	function pick(choice: ThemeChoice): void {
		chooseTheme(choice);
		chosen = choice;
	}
</script>

<div class="mt-2 border-t border-line px-3 pt-3 pb-1">
	<p id={labelId} class="text-xs font-medium text-ink-subtle">Theme</p>
	<div role="radiogroup" aria-labelledby={labelId} class="mt-2 flex flex-col gap-1">
		{#each choices as choice (choice)}
			<button
				type="button"
				role="radio"
				aria-checked={chosen === choice}
				class="flex items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-ink-muted transition
					hover:bg-raised hover:text-ink aria-checked:font-semibold aria-checked:text-ink"
				onclick={() => pick(choice)}
			>
				<ThemeChoiceDot isChosen={chosen === choice} />
				{themeChoiceLabels[choice]}
			</button>
		{/each}
	</div>
</div>
