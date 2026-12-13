<script lang="ts">
	import { languageNames, languages, type Language } from '$lib/data/tradeReady/wording/languages';

	let { label, picked, onPick }: { label: string; picked: Language; onPick: (language: Language) => void } = $props();

	const buttonClasses =
		'min-h-11 min-w-11 rounded-md border border-line px-3 text-sm font-medium text-ink-muted aria-pressed:border-action aria-pressed:bg-information-ground aria-pressed:text-ink';
</script>

<div class="flex gap-1" role="group" aria-label={label}>
	{#each languages as language (language)}
		<button type="button" lang={language} class={buttonClasses} aria-pressed={language === picked} data-language={language} onclick={() => onPick(language)}>
			{languageNames[language]}
		</button>
	{/each}
</div>
