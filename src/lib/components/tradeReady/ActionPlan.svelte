<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import type { StakedItem } from '$lib/data/tradeReady/checklistItemTypes';
	import type { ItemWordingContext } from '$lib/data/tradeReady/wording/itemWordingType';
	import StakeBadge from './StakeBadge.svelte';
	import { panelClasses } from './tradeReadyStyles';

	let { items, wordingContext }: { items: StakedItem[]; wordingContext: ItemWordingContext } = $props();

	const context = tradeReady();
	const { checklist, items: itemWording } = $derived(context.wording);
</script>

<section class={panelClasses} id="plan">
	<h2 class="font-display text-xl font-medium">{checklist.planHeading}</h2>
	{#if items.length === 0}
		<p>{checklist.allSorted}</p>
	{:else}
		<p class="text-ink-muted">{checklist.planLead}</p>
		<ol class="flex list-decimal flex-col gap-3 pl-6">
			{#each items as item (item.id)}
				{@const wording = itemWording[item.id]}
				<li>
					<strong>{wording.title(wordingContext)}.</strong>
					<StakeBadge stake={item.stake} stopsYouWorking={checklist.stopsYouWorking} />
					{wording.how(wordingContext)}
				</li>
			{/each}
		</ol>
		<div class="print:hidden"><Button onclick={() => window.print()}>{checklist.print}</Button></div>
	{/if}
</section>
