<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import QuietActionButton from '$lib/components/site/QuietActionButton.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { clientQuoteSentence, clientQuoteWords as words, isAwaitingAnswer, type ClientQuote } from '$lib/data/quotes/clientQuote';

	let { quote, openAction }: { quote: ClientQuote; openAction: string } = $props();

	const isOpenToThisSigner = $derived(isAwaitingAnswer(quote) && quote.isForThisSigner);
	const isSentToAnother = $derived(isAwaitingAnswer(quote) && !quote.isForThisSigner);
</script>

<DashboardPanel title={words.panelTitle}>
	<div class="flex flex-col gap-2 px-6 py-4 text-sm">
		<p class="font-display text-ink">{quote.title}, version {quote.version}</p>
		<p class="text-ink-muted">{clientQuoteSentence(quote)}</p>
		{#if quote.sentAt !== null}
			<p class="text-xs text-ink-subtle">Sent {formatBritishDate(quote.sentAt)}{quote.expiresOn === null ? '' : `, open until ${formatBritishDate(quote.expiresOn)}`}</p>
		{/if}
		{#if isOpenToThisSigner}
			<div><QuietActionButton action={openAction} savingLabel={words.opening}>{words.open}</QuietActionButton></div>
			<p class="text-xs text-ink-subtle">{words.linkNote}</p>
		{:else if isSentToAnother}
			<p class="text-ink-muted">{words.sentToAnother}</p>
		{/if}
	</div>
</DashboardPanel>
