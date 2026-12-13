<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { workingArrangements } from '$lib/data/tradeReady/checklistAnswers';
	import type { RankedChecklist } from '$lib/data/tradeReady/checklistRanking';
	import { nextDeadlineAfter } from '$lib/data/tradeReady/nextDeadline';
	import { asWidth, formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';
	import ChecklistBasisLine from './ChecklistBasisLine.svelte';
	import SummaryStat from './SummaryStat.svelte';
	import { leadClasses } from './tradeReadyStyles';

	let { ranked, onChangeAnswers }: { ranked: RankedChecklist; onChangeAnswers: () => void } = $props();

	const context = tradeReady();
	const { checklist } = $derived(context.wording);
	const { device } = context;
	const { workingArrangement } = $derived(device.answers);
	const { sorted, shown } = $derived(ranked);
	const sortedCount = $derived(sorted.length);
	const shownCount = $derived(shown.length);
	const sortedShare = $derived(asWidth(sortedCount / Math.max(1, shownCount)));
	const deadline = nextDeadlineAfter(new Date());
</script>

<section class="flex flex-col gap-4">
	<PageTitle>{checklist.heading}</PageTitle>
	<p class={leadClasses}>{checklist.lead}</p>
	{#if workingArrangement === workingArrangements.startingOut}<p class="text-ink-muted">{checklist.startingOut}</p>{/if}
	{#if workingArrangement === workingArrangements.unsure}<p class="text-ink-muted">{checklist.notSureHowYouWork}</p>{/if}
	<div class="h-2 overflow-hidden rounded-full bg-raised" aria-hidden="true">
		<div class="h-full bg-positive" {@attach (bar) => bar.style.setProperty('width', sortedShare)}></div>
	</div>
	<div class="grid grid-cols-3 gap-2">
		<SummaryStat figure={formatPounds(ranked.biggestOpenAmount)} label={checklist.biggestItem} />
		<SummaryStat figure={`${sortedCount}/${shownCount}`} label={checklist.inPlace(sortedCount, shownCount)} />
		{#if deadline !== null}
			<SummaryStat figure={`${deadline.daysAway}`} label={checklist.daysTo(deadline.daysAway, deadline.title)} />
		{/if}
	</div>
	<ChecklistBasisLine basis={ranked.basis} />
	<div class="flex flex-wrap gap-2 print:hidden">
		<Button onclick={onChangeAnswers}>{checklist.changeAnswers}</Button>
		<Button look="ghost" href="#plan">{checklist.goToPlan}</Button>
	</div>
</section>
