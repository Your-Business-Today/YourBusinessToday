<script lang="ts">
	import { onMount } from 'svelte';
	import { provideTradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { TradeReadyDevice } from '$lib/client/tradeReady/tradeReadyDevice.svelte';
	import PageMeta from '$lib/components/site/PageMeta.svelte';
	import TradeReadyFooter from '$lib/components/tradeReady/TradeReadyFooter.svelte';
	import TradeReadyHeader from '$lib/components/tradeReady/TradeReadyHeader.svelte';
	import { currentTaxYear, rulesFor } from '$lib/data/taxCalculator/taxYearRules';
	import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';
	import { englishWording } from '$lib/data/tradeReady/wording/english/englishWording';

	let { children } = $props();

	const device = new TradeReadyDevice();
	const wording = englishWording;
	const { shell } = wording;
	provideTradeReady({ device, rules: rulesFor(currentTaxYear(new Date())), wording });

	onMount(() => device.recall());
	$effect(() => device.remember());
</script>

<PageMeta title={shell.pageTitle} description={shell.pageDescription} path={tradeReadyPaths.refundCheck} />

<TradeReadyHeader />
<main class="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8">
	{@render children()}
</main>
<TradeReadyFooter />
