<script lang="ts">
	import CardDiscussion from './CardDiscussion.svelte';
	import CardEmail from './CardEmail.svelte';
	import CardFinancials from './CardFinancials.svelte';
	import CardFindings from './CardFindings.svelte';
	import CardPeopleAndNotes from './CardPeopleAndNotes.svelte';
	import CardSummary from './CardSummary.svelte';
	import FollowUps from './FollowUps.svelte';
	import ChangesTable from '$lib/components/changes/ChangesTable.svelte';
	import ResearchTools from './ResearchTools.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { cardTabKeys, cardTabsOf } from '$lib/data/pipeline/cardTabs';
	import { isWaitingToGo } from '$lib/data/approaches/approachRules';
	import { regardedNames } from '$lib/data/prospectLinks/linkedFirm';
	import { pipelineStageLabels, pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';
	import type { Snippet } from 'svelte';

	let { card, footer }: { card: FirmCard; footer?: Snippet } = $props();

	let selectedKey = $state<string>(cardTabKeys.email);
	const { approach } = $derived(card);
	const isEmailWaiting = $derived(approach !== null && isWaitingToGo(approach.state));
	const standing = $derived([pipelineStageLabels[card.stage], card.line, card.whyPicked].filter((part) => part !== '').join(' · '));
	const { followUps } = $derived(card);
	const isAtSent = $derived(card.stage === pipelineStages.sent);
	const isFollowedUp = $derived(isAtSent || followUps.length > 0);
	const regarding = $derived(approach === null ? [] : regardedNames(card, card.linked, approach));
</script>

<div class="flex min-h-0 flex-1 flex-col">
	<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 pt-2">
		<p class="min-w-0 flex-1 truncate text-xs text-ink-subtle" title={standing}>{standing}</p>
		<ResearchTools {card} />
	</div>
	{#if card.hasContextSinceEmail}
		<p class="px-6 pt-1 text-xs text-caution">Something was added after this email was written, so it may not use it.</p>
	{/if}
	<div class="px-6 pt-1">
		<TabStrip tabs={cardTabsOf(card)} bind:selectedKey />
	</div>
	<div class="min-h-0 flex-1 overflow-y-auto">
		{#if selectedKey === cardTabKeys.email}
			<CardEmail {approach} companyNumber={card.companyNumber} firmName={card.name} {regarding} picture={card.picture} testLabel={card.testLabel} />
			{#if isFollowedUp}
				<FollowUps companyNumber={card.companyNumber} {followUps} canFollowUp={isAtSent} />
			{/if}
		{:else if selectedKey === cardTabKeys.discussion}
			<CardDiscussion companyNumber={card.companyNumber} discussion={card.discussion} canPost={isEmailWaiting} />
		{:else if selectedKey === cardTabKeys.financials}
			<CardFinancials financials={card.financials} />
		{:else if selectedKey === cardTabKeys.summary}
			<CardSummary {card} />
		{:else if selectedKey === cardTabKeys.references}
			<CardFindings {card} />
		{:else if selectedKey === cardTabKeys.changes}
			<ChangesTable changes={card.changes} emptyMessage="Nothing has been filed or flagged for this firm since it was first checked." />
		{:else}
			<CardPeopleAndNotes {card} />
		{/if}
	</div>
	{#if footer}
		<div class="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-line bg-raised px-6 py-3">
			{@render footer()}
		</div>
	{/if}
</div>
