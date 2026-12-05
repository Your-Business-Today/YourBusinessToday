<script lang="ts">
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import { describeOverLimitRisk } from '$lib/data/approaches/describeDailyLimit';
	import { sendingLimitChoices } from '$lib/data/approaches/sendingWarmUp';

	let { readyCount, roomToday }: { readyCount: number; roomToday: number } = $props();

	let isConfirming = $state(false);

	const risk = $derived(describeOverLimitRisk(readyCount, roomToday));
	const overrideFields = { limit: sendingLimitChoices.overridden };
</script>

<aside role="note" class="flex flex-col gap-2 rounded-2xl border border-caution/40 bg-caution/5 px-5 py-4 text-sm text-chalk/75">
	<h3 class="font-display text-sm text-caution">Sending all {readyCount} today would hurt our sender reputation</h3>
	<p>{risk}</p>
	<button type="button" onclick={() => (isConfirming = true)} class="self-start font-display text-sm text-caution underline">
		Send all {readyCount} anyway
	</button>
</aside>

<DangerConfirmModal
	bind:isOpen={isConfirming}
	title={`Send all ${readyCount} today?`}
	description={`${risk} Going over the limit cannot be called back once the emails have gone.`}
	action="?/sendAll"
	fields={overrideFields}
	submitLabel={`Send all ${readyCount}`}
	savingLabel="Sending…"
	confirmWord="SEND ALL"
/>
