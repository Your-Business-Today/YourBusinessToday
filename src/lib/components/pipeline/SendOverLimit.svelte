<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import SendingOptionRow from './SendingOptionRow.svelte';
	import { describeOverLimitRisk } from '$lib/data/approaches/describeDailyLimit';
	import { sendingLimitChoices } from '$lib/data/approaches/sendingWarmUp';

	let { readyCount, roomToday }: { readyCount: number; roomToday: number } = $props();

	let isConfirming = $state(false);

	const risk = $derived(describeOverLimitRisk(readyCount, roomToday));
	const overrideFields = { limit: sendingLimitChoices.overridden };
</script>

<SendingOptionRow title={`Send all ${readyCount} today, over the limit`} description={risk}>
	<Button look="secondary" isDestructive onclick={() => (isConfirming = true)}>Send all {readyCount}…</Button>
</SendingOptionRow>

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
