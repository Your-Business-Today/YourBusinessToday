<script lang="ts">
	import MinuteEntriesTable from './MinuteEntriesTable.svelte';
	import AssignMinutesForm from './AssignMinutesForm.svelte';
	import BuyMinutesForm from './BuyMinutesForm.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { paneToolbarClasses } from '$lib/components/workspace/workspaceStyles';
	import { describeReceptionistMinutes } from '$lib/data/receptionistMinutes/describeReceptionistMinutes';
	import type { ReceptionistMinutes } from '$lib/data/receptionistMinutes/receptionistMinutes';

	let { minutes, canBuy, canAssign }: { minutes: ReceptionistMinutes; canBuy: boolean; canAssign: boolean } = $props();

	let isBuyOpen = $state(false);
	let isAssignOpen = $state(false);

	const words = $derived(describeReceptionistMinutes(minutes));
	const entries = $derived(minutes.entries);
	const hasPrice = $derived(minutes.minutesLine !== null);
</script>

{#if canBuy || canAssign}
	<div class={paneToolbarClasses}>
		{#if canBuy && hasPrice}
			<Button onclick={() => (isBuyOpen = true)}>Buy minutes</Button>
		{/if}
		{#if canAssign}
			<Button onclick={() => (isAssignOpen = true)}>Give minutes free</Button>
		{/if}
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

{#if canBuy && hasPrice}
	<Modal title={`Buy minutes for ${minutes.organisationName}`} bind:isOpen={isBuyOpen}>
		<BuyMinutesForm onSaved={() => (isBuyOpen = false)} />
	</Modal>
{/if}
{#if canAssign}
	<Modal title={`Give ${minutes.organisationName} minutes free`} bind:isOpen={isAssignOpen}>
		<AssignMinutesForm onSaved={() => (isAssignOpen = false)} />
	</Modal>
{/if}
