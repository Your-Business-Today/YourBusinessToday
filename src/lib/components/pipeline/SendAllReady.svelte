<script lang="ts">
	import { enhance } from '$app/forms';
	import AutomaticSendingPanel from '$lib/components/approaches/AutomaticSendingPanel.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import SendOverLimit from './SendOverLimit.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { describeDailyLimit } from '$lib/data/approaches/describeDailyLimit';
	import { roomLeftToday, sendingLimitChoices } from '$lib/data/approaches/sendingWarmUp';
	import type { SendingStanding } from '$lib/server/approaches/readSendingStanding';

	let { sending, readyCount, isAdmin }: { sending: SendingStanding; readyCount: number; isAdmin: boolean } = $props();

	const tracker = new FormTracker();
	const roomToday = $derived(roomLeftToday(sending.limit, sending.sentToday));
	const goingToday = $derived(Math.min(readyCount, roomToday));
	const isOverLimit = $derived(readyCount > roomToday);
	const { isAutomatic } = $derived(sending.sending);
	const automaticState = $derived(isAutomatic ? 'on' : 'off');
	const limitToday = $derived(describeDailyLimit(sending, sending.sentToday));
</script>

{#if readyCount > 0}
		<form method="POST" action="?/sendAll" use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-3">
			<input type="hidden" name="limit" value={sendingLimitChoices.safe} />
			{#if goingToday > 0}
				<Button type="submit" look="primary" isSaving={tracker.isSaving} savingLabel="Sending…">Send today's {goingToday}</Button>
			{/if}
			<span class="text-xs text-chalk-subtle">{limitToday}</span>
		</form>
{/if}
<details class="order-last text-sm open:basis-full">
	<summary class="cursor-pointer text-xs text-chalk-subtle hover:text-chalk">Automatic sending is {automaticState} · more sending options</summary>
	<div class="flex flex-col gap-3 pt-3">
		{#if isOverLimit}
			<SendOverLimit {readyCount} {roomToday} />
		{/if}
		<AutomaticSendingPanel {sending} {isAdmin} />
	</div>
</details>
