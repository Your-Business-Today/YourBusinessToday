<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import MoreSendingOptions from './MoreSendingOptions.svelte';
	import SendingFigure from './SendingFigure.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { describeLinedUpStanding } from '$lib/data/approaches/describeLineUp';
	import { roomLeftToday } from '$lib/data/approaches/sendingWarmUp';
	import type { SendingStanding } from '$lib/server/approaches/readSendingStanding';

	type StripProps = { sending: SendingStanding; readyCount: number; linedUpCount: number; nextSending: string; isAdmin: boolean };

	let { sending, readyCount, linedUpCount, nextSending, isAdmin }: StripProps = $props();

	const tracker = new FormTracker();
	const { isAutomatic } = $derived(sending.sending);
	const roomToday = $derived(roomLeftToday(sending.limit, sending.sentToday));
	const draftedCount = $derived(readyCount - linedUpCount);
	const roomToLineUp = $derived(Math.max(0, Math.min(roomToday - linedUpCount, draftedCount)));
	const standing = $derived(describeLinedUpStanding({ linedUpCount, isAutomatic, nextSending }));
</script>

<section class="flex flex-col gap-3 border-b border-hairline px-6 py-4" aria-label="Sending">
	<div class="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
		<dl class="flex flex-wrap items-center gap-x-8 gap-y-2">
			<SendingFigure label="Sent today" figure={`${sending.sentToday} of ${sending.limit}`} />
			<SendingFigure label="Lined up to send" figure={String(linedUpCount)} isGoing={linedUpCount > 0} />
			<SendingFigure label="Drafted, not lined up" figure={String(draftedCount)} />
		</dl>
		{#if roomToLineUp > 0}
			<form method="POST" action="?/lineUpTodays" use:enhance={tracker.submit()}>
				<Button type="submit" look="primary" isSaving={tracker.isSaving} savingLabel="Lining up…">Line up the top {roomToLineUp} drafted</Button>
			</form>
		{/if}
	</div>
	<p class="text-sm text-chalk/80">{standing}</p>
	<MoreSendingOptions {sending} {readyCount} {roomToday} {isAdmin} />
</section>
