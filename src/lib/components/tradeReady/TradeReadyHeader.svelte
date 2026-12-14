<script lang="ts">
	import { page } from '$app/state';
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import TabStrip, { type Tab } from '$lib/components/workspace/TabStrip.svelte';
	import type { Language } from '$lib/data/tradeReady/wording/languages';
	import LanguagePicker from './LanguagePicker.svelte';
	import { tradeReadyLabel } from '$lib/data/tradeReady/tradeReadyPaths';
	import { tradeReadyTools } from '$lib/data/tradeReady/tradeReadyTools';

	let { language, onPickLanguage }: { language: Language; onPickLanguage: (language: Language) => void } = $props();

	const context = tradeReady();
	const { shell } = $derived(context.wording);
	const { tools: toolNames } = $derived(shell);
	const tabs: Tab[] = $derived(tradeReadyTools.map(({ key, path }) => ({ key, label: toolNames[key], count: null, href: path })));
	const { pathname } = $derived(page.url);
	const pickedTool = $derived(tradeReadyTools.find(({ path }) => path === pathname));
	let selectedKey = $derived(pickedTool?.key ?? '');
</script>

<header class="border-b border-line bg-surface print:hidden">
	<div class="mx-auto flex max-w-3xl flex-col gap-2 px-4 pt-4">
		<div class="flex flex-wrap items-center justify-between gap-2">
			<p class="flex items-baseline gap-2 font-display text-lg font-semibold">
				{tradeReadyLabel}<small class="text-xs font-normal text-ink-subtle">Your Business Today</small>
			</p>
			<LanguagePicker label={shell.languageLabel} picked={language} onPick={onPickLanguage} />
		</div>
		{#if shell.translationNote !== null}<p class="text-xs text-ink-subtle" data-translation-note>{shell.translationNote}</p>{/if}
		<nav aria-label={shell.sectionsLabel}><TabStrip {tabs} bind:selectedKey /></nav>
	</div>
</header>
