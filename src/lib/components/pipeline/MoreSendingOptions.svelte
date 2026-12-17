<script lang="ts">
	import AutomaticSendingSwitch from './AutomaticSendingSwitch.svelte';
	import SendingPaceSetting from './SendingPaceSetting.svelte';
	import SendOverLimit from './SendOverLimit.svelte';
	import SendTopNow from './SendTopNow.svelte';
	import { describeDailyLimit } from '$lib/data/approaches/describeDailyLimit';
	import type { SendingStanding } from '$lib/server/approaches/readSendingStanding';

	type OptionsProps = { sending: SendingStanding; readyCount: number; roomToday: number; isAdmin: boolean; standing: string };

	let { sending, readyCount, roomToday, isAdmin, standing }: OptionsProps = $props();

	const goingToday = $derived(Math.min(readyCount, roomToday));
	const limitToday = $derived(describeDailyLimit(sending, sending.sentToday));
</script>

<div class="mt-2 flex flex-col divide-y divide-line border-t border-line text-sm">
	<p class="py-3 text-xs text-ink-subtle">{standing} {limitToday}</p>
	{#if goingToday > 0}
		<SendTopNow {goingToday} />
	{/if}
	{#if readyCount > roomToday}
		<SendOverLimit {readyCount} {roomToday} />
	{/if}
	<SendingPaceSetting dailyPace={sending.sending.dailyPace} />
	<AutomaticSendingSwitch sending={sending.sending} {readyCount} {isAdmin} />
</div>
