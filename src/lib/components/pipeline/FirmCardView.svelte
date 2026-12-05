<script lang="ts">
	import CardContext from './CardContext.svelte';
	import CardDiscussion from './CardDiscussion.svelte';
	import CardEmail from './CardEmail.svelte';
	import CardFindings from './CardFindings.svelte';
	import CardHistory from './CardHistory.svelte';
	import CardLinks from './CardLinks.svelte';
	import CardPeople from './CardPeople.svelte';
	import CardSummary from './CardSummary.svelte';
	import ReplyForm from './ReplyForm.svelte';
	import ResearchTools from './ResearchTools.svelte';
	import { isWaitingToGo } from '$lib/data/approaches/approachRules';
	import { regardedNames } from '$lib/data/prospectLinks/linkedFirm';
	import { pipelineStageLabels, pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';
	import type { Snippet } from 'svelte';

	let { card, footer }: { card: FirmCard; footer?: Snippet } = $props();

	const history = $derived(card.history);
	const hasEmail = $derived(card.approach !== null);
	const { approach } = $derived(card);
	const isEmailWaiting = $derived(approach !== null && isWaitingToGo(approach.state));
	const hasHistory = $derived(history.length > 0);
	const awaitingReply = $derived(card.stage === pipelineStages.sent ? card.approach : null);
	const regarding = $derived(card.approach === null ? [] : regardedNames(card, card.linked, card.approach));
</script>

<div class="flex flex-col bg-night">
	<ResearchTools {card} />
	<p class="px-6 pt-4 text-xs text-chalk-subtle">{pipelineStageLabels[card.stage]} · {card.line}</p>
	{#if card.hasContextSinceEmail}
		<p class="px-6 pt-1 text-xs text-caution">Something was added after this email was written, so it may not use it.</p>
	{/if}
	<div class="mt-3 border-y border-hairline">
		<CardSummary {card} />
	</div>
	<div class="grid grid-cols-1 divide-y divide-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
		<CardFindings {card} />
		<div class="flex min-w-0 flex-col divide-y divide-hairline">
			<CardEmail approach={card.approach} companyNumber={card.companyNumber} regarding={regarding} />
			{#if hasEmail}
				<CardDiscussion companyNumber={card.companyNumber} discussion={card.discussion} canPost={isEmailWaiting} />
			{/if}
		</div>
	</div>
	<div class="grid grid-cols-1 divide-y divide-hairline border-t border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
		<div class="flex min-w-0 flex-col divide-y divide-hairline">
			<CardPeople people={card.people} />
			<CardLinks companyNumber={card.companyNumber} stage={card.stage} linked={card.linked} />
		</div>
		<CardContext companyNumber={card.companyNumber} context={card.context} hasBox={hasEmail} />
	</div>
	{#if hasHistory}
		<div class="grid grid-cols-1 divide-y divide-hairline border-t border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
			<CardHistory {history} leadHref={card.leadHref} meetingHref={card.meetingHref} />
			{#if awaitingReply !== null}
				<ReplyForm companyNumber={awaitingReply.companyNumber} toEmail={awaitingReply.toEmail} />
			{/if}
		</div>
	{/if}
	{#if footer}
		<div class="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-6 py-4">
			{@render footer()}
		</div>
	{/if}
</div>
