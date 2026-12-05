<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import SendingOptionRow from './SendingOptionRow.svelte';
	import { sendingLimitChoices } from '$lib/data/approaches/sendingWarmUp';

	let { goingToday }: { goingToday: number } = $props();

	let isConfirming = $state(false);

	const withinLimitFields = { limit: sendingLimitChoices.safe };
	const whatItSends = $derived(
		`Sends the ${goingToday} at the top of the ranking straight away, in one go, whether or not they are lined up. Today's limit is kept to.`
	);
</script>

<SendingOptionRow title={`Send the top ${goingToday} now`} description={whatItSends}>
	<Button look="secondary" onclick={() => (isConfirming = true)}>Send {goingToday} now…</Button>
</SendingOptionRow>

<DangerConfirmModal
	bind:isOpen={isConfirming}
	title={`Send the top ${goingToday} now?`}
	description={`${whatItSends} An email cannot be called back once it has gone.`}
	action="?/sendAll"
	fields={withinLimitFields}
	submitLabel={`Send ${goingToday} now`}
	savingLabel="Sending…"
	confirmWord="SEND"
/>
