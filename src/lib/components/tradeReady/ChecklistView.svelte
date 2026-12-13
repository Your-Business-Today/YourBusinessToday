<script lang="ts">
	import { constructionRulesCheckedOn } from '$lib/data/taxCalculator/constructionRules';
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { checklistFiguresFor } from '$lib/data/tradeReady/checklistFigures';
	import type { RankedChecklist } from '$lib/data/tradeReady/checklistRanking';
	import { tiedUpByUnregisteredRate } from '$lib/data/tradeReady/stakeFigures';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';
	import ActionPlan from './ActionPlan.svelte';
	import ChecklistItemCard from './ChecklistItemCard.svelte';
	import ChecklistSummary from './ChecklistSummary.svelte';
	import SourceLine from './SourceLine.svelte';
	import { disclosureSummaryClasses } from './tradeReadyStyles';

	let { ranked, onChangeAnswers }: { ranked: RankedChecklist; onChangeAnswers: () => void } = $props();

	const context = tradeReady();
	const { checklist } = $derived(context.wording);
	const { device, rules } = context;
	const { constructionIndustryScheme } = rules;
	const figures = checklistFiguresFor(rules);
	const wordingContext = $derived({ answers: device.answers, figures, tiedUp: formatPounds(tiedUpByUnregisteredRate(ranked.basis, rules)) });
	const { open, onSite, sorted } = $derived(ranked);
</script>

<ChecklistSummary {ranked} {onChangeAnswers} />
<section class="flex flex-col gap-3" id="ranked" aria-label={checklist.heading}>
	{#each open as item, index (item.id)}
		<ChecklistItemCard {item} rank={index + 1} {wordingContext} />
	{/each}
</section>
{#if onSite.length > 0}
	<section class="flex flex-col gap-3" id="on-site">
		<h2 class="font-display text-xl font-medium">{checklist.stopsYouWorking}</h2>
		<p class="text-ink-muted">{checklist.stopsYouWorkingLead}</p>
		{#each onSite as item (item.id)}
			<ChecklistItemCard {item} rank={null} {wordingContext} />
		{/each}
	</section>
{/if}
{#if sorted.length > 0}
	<details class="flex flex-col gap-3" id="sorted">
		<summary class={disclosureSummaryClasses}>{checklist.sortedCount(sorted.length)}</summary>
		{#each sorted as item (item.id)}
			<ChecklistItemCard {item} rank={null} {wordingContext} />
		{/each}
	</details>
{/if}
<SourceLine sourceUrl={constructionIndustryScheme.sourceUrl} checkedOn={constructionRulesCheckedOn} />
<ActionPlan items={[...open, ...onSite]} {wordingContext} />
