<script lang="ts">
	import { onMount } from 'svelte';
	import { AccountSync } from '$lib/client/tradeReady/accountSync.svelte';
	import { provideTradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { ChosenLanguage } from '$lib/client/tradeReady/chosenLanguage.svelte';
	import { TradeReadyDevice } from '$lib/client/tradeReady/tradeReadyDevice.svelte';
	import PageMeta from '$lib/components/site/PageMeta.svelte';
	import TradeReadyFooter from '$lib/components/tradeReady/TradeReadyFooter.svelte';
	import TradeReadyHeader from '$lib/components/tradeReady/TradeReadyHeader.svelte';
	import { currentTaxYear, rulesFor } from '$lib/data/taxCalculator/taxYearRules';
	import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';
	import { englishLanguage, wordingIn } from '$lib/data/tradeReady/wording/languages';

	let { data, children } = $props();

	const device = new TradeReadyDevice();
	const language = new ChosenLanguage();
	const accountSync = new AccountSync(device, language);
	const wording = $derived(wordingIn[language.code]);
	const { shell } = $derived(wording);
	provideTradeReady({
		device,
		rules: rulesFor(currentTaxYear(new Date())),
		get wording() {
			return wordingIn[language.code];
		},
		get language() {
			return language.code;
		}
	});

	onMount(() => {
		device.recall();
		language.recall();
		accountSync.recallFrom(data.tradeReadyAccount);
	});
	$effect(() => accountSync.keepSaved(data.tradeReadyAccount));
	$effect(() => device.remember());
	$effect(() => language.remember());
	$effect(() => {
		const { documentElement: root } = document;
		root.setAttribute('lang', language.code);
		return () => root.setAttribute('lang', englishLanguage);
	});
</script>

<PageMeta title={shell.pageTitle} description={shell.pageDescription} path={tradeReadyPaths.refundCheck} />

<TradeReadyHeader language={language.code} onPickLanguage={(picked) => (language.code = picked)} />
<main class="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8">
	{@render children()}
</main>
<TradeReadyFooter />
