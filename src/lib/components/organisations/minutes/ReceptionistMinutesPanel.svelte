<script lang="ts">
	import MinuteEntriesTable from './MinuteEntriesTable.svelte';
	import TopUpMinutesForm from './TopUpMinutesForm.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { paneToolbarClasses } from '$lib/components/workspace/workspaceStyles';
	import { describeReceptionistMinutes } from '$lib/data/receptionistMinutes/describeReceptionistMinutes';
	import type { ReceptionistMinutes } from '$lib/data/receptionistMinutes/receptionistMinutes';

	let { minutes, canTopUp }: { minutes: ReceptionistMinutes; canTopUp: boolean } = $props();

	let isTopUpOpen = $state(false);

	const words = $derived(describeReceptionistMinutes(minutes));
	const entries = $derived(minutes.entries);
	const canBuy = $derived(canTopUp && minutes.minutesLine !== null);
</script>

{#if canBuy}
	<div class={paneToolbarClasses}>
		<Button onclick={() => (isTopUpOpen = true)}>Top up minutes</Button>
	</div>
{/if}

<div class="flex flex-col gap-4">
	<DashboardPanel title={words.headline}>
		<div class="flex flex-col gap-1 text-sm text-ink-muted">
			<p>{words.buying}</p>
			<p>{words.atNone}</p>
		</div>
	</DashboardPanel>
	<DashboardPanel title="Minutes ledger" count={entries.length}>
		<MinuteEntriesTable {entries} />
	</DashboardPanel>
</div>

{#if canBuy}
	<Modal title={`Top up ${minutes.organisationName}'s minutes`} bind:isOpen={isTopUpOpen}>
		<TopUpMinutesForm onSaved={() => (isTopUpOpen = false)} />
	</Modal>
{/if}
