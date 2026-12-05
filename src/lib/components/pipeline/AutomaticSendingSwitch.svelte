<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import SendingOptionRow from './SendingOptionRow.svelte';
	import { sendingHoursInWords } from '$lib/data/approaches/sendingHours';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { ApproachSending } from '$lib/data/approaches/approach';

	let { sending, readyCount, isAdmin }: { sending: ApproachSending; readyCount: number; isAdmin: boolean } = $props();

	let isConfirming = $state(false);

	const { isAutomatic, switchedAt } = $derived(sending);
	const title = $derived(isAutomatic ? 'Automatic sending is on' : 'Automatic sending is off');
	const lastMoved = $derived(switchedAt === null ? '' : ` Last moved ${formatUkDateTime(switchedAt)}.`);
	const whatOnDoes = `every email at Ready to send goes out ${sendingHoursInWords}, up to the day's limit, without anyone lining it up`;
	const standing = $derived(isAutomatic ? `While it is on, ${whatOnDoes}.` : 'Only the emails a person lines up or sends go.');
	const turnOnFields = { automatic: 'on' };
</script>

<SendingOptionRow {title} description={`${standing}${lastMoved}`}>
	{#if isAdmin && isAutomatic}
		<form method="POST" action="?/switch">
			<input type="hidden" name="automatic" value="off" />
			<Button type="submit" look="secondary">Turn automatic sending off</Button>
		</form>
	{/if}
	{#if isAdmin && !isAutomatic}
		<Button look="secondary" onclick={() => (isConfirming = true)}>Turn automatic sending on…</Button>
	{/if}
</SendingOptionRow>

<DangerConfirmModal
	bind:isOpen={isConfirming}
	title="Turn automatic sending on?"
	description={`All ${readyCount} at Ready to send would go out over the coming days: ${whatOnDoes}. It can be turned off again here, but an email that has gone cannot be called back.`}
	action="?/switch"
	fields={turnOnFields}
	submitLabel="Turn automatic sending on"
	savingLabel="Turning on…"
/>
