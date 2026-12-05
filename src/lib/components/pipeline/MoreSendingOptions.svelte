<script lang="ts">
	import AutomaticSendingSwitch from './AutomaticSendingSwitch.svelte';
	import SendOverLimit from './SendOverLimit.svelte';
	import SendTopNow from './SendTopNow.svelte';
	import { describeDailyLimit } from '$lib/data/approaches/describeDailyLimit';
	import type { SendingStanding } from '$lib/server/approaches/readSendingStanding';

	let { sending, readyCount, roomToday, isAdmin }: { sending: SendingStanding; readyCount: number; roomToday: number; isAdmin: boolean } = $props();

	const goingToday = $derived(Math.min(readyCount, roomToday));
	const limitToday = $derived(describeDailyLimit(sending, sending.sentToday));
</script>

<details class="text-sm">
	<summary class="cursor-pointer text-xs text-chalk-subtle hover:text-chalk">More sending options</summary>
	<div class="flex flex-col divide-y divide-hairline pt-1">
		<p class="py-3 text-xs text-chalk-subtle">{limitToday}</p>
		{#if goingToday > 0}
			<SendTopNow {goingToday} />
		{/if}
		{#if readyCount > roomToday}
			<SendOverLimit {readyCount} {roomToday} />
		{/if}
		<AutomaticSendingSwitch sending={sending.sending} {readyCount} {isAdmin} />
	</div>
</details>
