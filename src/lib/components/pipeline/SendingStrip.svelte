<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import MoreSendingOptions from './MoreSendingOptions.svelte';
	import SendingFigure from './SendingFigure.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { describeLinedUpStanding, describeStandingBriefly } from '$lib/data/approaches/describeLineUp';
	import { roomLeftToday } from '$lib/data/approaches/sendingWarmUp';
	import { limitAtPace } from '$lib/data/approaches/sendingPace';
	import type { Snippet } from 'svelte';
	import type { SendingStanding } from '$lib/server/approaches/readSendingStanding';

	type StripProps = { sending: SendingStanding; readyCount: number; linedUpCount: number; nextSending: string; isAdmin: boolean; tools?: Snippet };

	let { sending, readyCount, linedUpCount, nextSending, isAdmin, tools }: StripProps = $props();

	let isShowingOptions = $state(false);

	const tracker = new FormTracker();
	const { isAutomatic } = $derived(sending.sending);
	const roomToday = $derived(roomLeftToday(sending.limit, sending.sentToday));
	const draftedCount = $derived(readyCount - linedUpCount);
	const roomAtPace = $derived(roomLeftToday(limitAtPace(sending.limit, sending.sending.dailyPace), sending.sentToday));
	const roomToLineUp = $derived(Math.max(0, Math.min(roomAtPace - linedUpCount, draftedCount)));
	const linedUpStanding = $derived({ linedUpCount, isAutomatic, nextSending });
	const standing = $derived(describeLinedUpStanding(linedUpStanding));
	const briefStanding = $derived(describeStandingBriefly(linedUpStanding));
</script>

<section class="flex flex-col border-b border-line px-6 py-2" aria-label="Sending">
	<div class="flex flex-wrap items-center gap-x-5 gap-y-2">
		<dl class="flex flex-wrap items-baseline gap-x-5 gap-y-1">
			<SendingFigure label="Sent today" figure={`${sending.sentToday} of ${sending.limit}`} />
			<SendingFigure label="Left today" figure={String(roomToday)} />
			<SendingFigure label="Lined up" figure={String(linedUpCount)} isGoing={linedUpCount > 0} />
			<SendingFigure label="Drafted" figure={String(draftedCount)} />
		</dl>
		<p class="min-w-0 flex-1 truncate text-xs text-ink-subtle" title={standing}>{briefStanding}</p>
		{@render tools?.()}
		{#if roomToLineUp > 0}
			<form method="POST" action="?/lineUpTodays" use:enhance={tracker.submit()}>
				<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Lining up…">Line up the top {roomToLineUp} drafted</Button>
			</form>
		{/if}
		<Button look="ghost" onclick={() => (isShowingOptions = !isShowingOptions)}>{isShowingOptions ? 'Hide sending options' : 'More sending options'}</Button>
	</div>
	{#if isShowingOptions}
		<MoreSendingOptions {sending} {readyCount} {roomToday} {isAdmin} {standing} />
	{/if}
</section>
