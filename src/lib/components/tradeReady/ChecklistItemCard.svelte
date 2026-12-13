<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { itemStatuses, type StakedItem } from '$lib/data/tradeReady/checklistItemTypes';
	import type { ItemWordingContext } from '$lib/data/tradeReady/wording/itemWordingType';
	import ItemStatusButtons from './ItemStatusButtons.svelte';
	import StakeBadge from './StakeBadge.svelte';
	import { disclosureSummaryClasses, textLinkClasses } from './tradeReadyStyles';

	let { item, rank, wordingContext }: { item: StakedItem; rank: number | null; wordingContext: ItemWordingContext } = $props();

	const context = tradeReady();
	const { checklist, items } = $derived(context.wording);
	const { device } = context;
	const wording = $derived(items[item.id]);
	const { stake } = $derived(item);
	const status = $derived(device.statuses[item.id]);
	const isSortingStarted = $derived(status !== undefined && status !== itemStatuses.done);
	const describeStake = $derived(checklist.stakes[stake.reason]);
	const { figures } = $derived(wordingContext);
</script>

<article class="flex flex-col gap-2 rounded-md border border-line bg-surface p-4" data-item={item.id} data-amount={stake.amount === null ? '' : Math.round(stake.amount)}>
	<p class="flex flex-wrap items-center gap-2">
		{#if rank !== null}
			<span class="grid size-8 place-items-center rounded-full bg-ink font-bold text-page" aria-label={checklist.rankLabel(rank)}>{rank}</span>
		{/if}
		<StakeBadge {stake} stopsYouWorking={checklist.stopsYouWorking} />
		<span class="text-sm text-ink-subtle">{describeStake(figures)}</span>
	</p>
	<div class="flex flex-wrap items-start justify-between gap-2">
		<h3 class="min-w-0 flex-1 basis-56 font-display text-lg font-medium">{wording.title(wordingContext)}</h3>
		<ItemStatusButtons itemId={item.id} />
	</div>
	<p class="text-xs font-semibold tracking-wide text-ink-subtle uppercase">{checklist.groups[item.group]}</p>
	<p class="text-ink-muted">{wording.why(wordingContext)}</p>
	<details open={isSortingStarted}>
		<summary class={disclosureSummaryClasses}>{checklist.howToSortIt}</summary>
		<p class="text-ink-muted">{wording.how(wordingContext)}</p>
		{#if item.toolPath !== undefined && wording.toolLink !== undefined}
			<a href={item.toolPath} class={textLinkClasses}>{wording.toolLink}</a>
		{/if}
	</details>
</article>
