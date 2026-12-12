<script lang="ts">
	import type { Snippet } from 'svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import { isSendable, quoteStandingWords } from '$lib/data/quotes/quoteStanding';
	import { quoteSendingSentence } from '$lib/data/quotes/quoteSendingWords';
	import type { QuoteSendingShown } from '$lib/data/quotes/quoteSending';
	import QuoteSendForm from './QuoteSendForm.svelte';
	import { quoteStandingTones } from './quoteStandingTones';

	type Props = { sending: QuoteSendingShown; isLatest: boolean; companyName: string; documentHref: string | null; doneWords: string | null; children?: Snippet };

	let { sending, isLatest, companyName, documentHref, doneWords, children }: Props = $props();

	const { standing } = $derived(sending);
	const canSend = $derived(isLatest && isSendable(standing));
	const isOlderDraft = $derived(!isLatest && isSendable(standing));
</script>

<DashboardPanel isPadded class="mx-auto w-full max-w-5xl">
	<section class="flex flex-col gap-4" aria-label="With the customer">
		<div class="flex flex-wrap items-center gap-3">
			<h2 class="font-display text-base font-semibold text-ink">With the customer</h2>
			<Badge label={quoteStandingWords[standing]} tone={quoteStandingTones[standing]} />
		</div>
		<FlashMessage message={doneWords ?? undefined} />
		<p class="text-sm text-ink-muted">{quoteSendingSentence(sending)}</p>
		{#if documentHref !== null}
			<p class="text-sm"><a href={documentHref} class="text-information hover:underline">Open the sent copy and its signing</a></p>
		{/if}
		{#if canSend}
			<QuoteSendForm {companyName} />
		{:else if isOlderDraft}
			<p class="text-sm text-ink-subtle">Only the latest version is sent to the customer.</p>
		{/if}
		{@render children?.()}
	</section>
</DashboardPanel>
