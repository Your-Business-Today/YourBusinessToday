<script lang="ts">
	import CardContext from './CardContext.svelte';
	import CardHistory from './CardHistory.svelte';
	import CardLinks from './CardLinks.svelte';
	import CardPeople from './CardPeople.svelte';
	import ReplyForm from './ReplyForm.svelte';
	import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';

	let { card }: { card: FirmCard } = $props();

	const { history, approach } = $derived(card);
	const hasHistory = $derived(history.length > 0);
	const awaitingReply = $derived(card.stage === pipelineStages.sent ? approach : null);
</script>

<div class="grid grid-cols-1 divide-y divide-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
	<div class="flex min-w-0 flex-col divide-y divide-hairline">
		<CardPeople people={card.people} />
		<CardLinks companyNumber={card.companyNumber} stage={card.stage} linked={card.linked} />
	</div>
	<CardContext companyNumber={card.companyNumber} context={card.context} hasBox={approach !== null} />
</div>
{#if hasHistory}
	<div class="grid grid-cols-1 divide-y divide-hairline border-t border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
		<CardHistory {history} leadHref={card.leadHref} meetingHref={card.meetingHref} />
		{#if awaitingReply !== null}
			<ReplyForm companyNumber={awaitingReply.companyNumber} toEmail={awaitingReply.toEmail} />
		{/if}
	</div>
{/if}
