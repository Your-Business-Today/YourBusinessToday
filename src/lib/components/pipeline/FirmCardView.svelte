<script lang="ts">
	import CardDiscussion from './CardDiscussion.svelte';
	import CardEmail from './CardEmail.svelte';
	import CardFinancials from './CardFinancials.svelte';
	import CardFindings from './CardFindings.svelte';
	import CardPeopleAndNotes from './CardPeopleAndNotes.svelte';
	import CardSummary from './CardSummary.svelte';
	import ChangesTable from '$lib/components/changes/ChangesTable.svelte';
	import ResearchTools from './ResearchTools.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { cardTabKeys, cardTabsOf } from '$lib/data/pipeline/cardTabs';
	import { isWaitingToGo } from '$lib/data/approaches/approachRules';
	import { regardedNames } from '$lib/data/prospectLinks/linkedFirm';
	import { pipelineStageLabels } from '$lib/data/pipeline/pipelineStages';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';
	import type { Snippet } from 'svelte';

	let { card, footer }: { card: FirmCard; footer?: Snippet } = $props();

	let selectedKey = $state<string>(cardTabKeys.email);
	const { approach } = $derived(card);
	const hasEmail = $derived(approach !== null);
	const isEmailWaiting = $derived(approach !== null && isWaitingToGo(approach.state));
	const regarding = $derived(approach === null ? [] : regardedNames(card, card.linked, approach));
</script>

<div class="flex min-h-0 flex-1 flex-col">
	<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 pt-3">
		<p class="text-xs text-chalk-subtle">{pipelineStageLabels[card.stage]} · {card.line}</p>
		<ResearchTools {card} />
	</div>
	<p class="px-6 pt-1 text-xs text-chalk-subtle">{card.whyPicked}</p>
	{#if card.hasContextSinceEmail}
		<p class="px-6 pt-1 text-xs text-caution">Something was added after this email was written, so it may not use it.</p>
	{/if}
	<div class="px-6 pt-1">
		<TabStrip tabs={cardTabsOf(card)} bind:selectedKey />
	</div>
	<div class="min-h-0 flex-1 overflow-y-auto">
		{#if selectedKey === cardTabKeys.email}
			<div class="grid grid-cols-1 divide-y divide-hairline xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:divide-x xl:divide-y-0">
				<CardEmail {approach} companyNumber={card.companyNumber} {regarding} />
				{#if hasEmail}
					<CardDiscussion companyNumber={card.companyNumber} discussion={card.discussion} canPost={isEmailWaiting} />
				{/if}
			</div>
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
		<div class="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-hairline bg-carriage-raised px-6 py-3">
			{@render footer()}
		</div>
	{/if}
</div>
