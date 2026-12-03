<script lang="ts">
	import ApproachDraft from '$lib/components/approaches/ApproachDraft.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import type { ApproachBatch, ApproachSending, ProspectApproach } from '$lib/data/approaches/approach';

	let {
		batch,
		waitingCount,
		unlistedDrafts,
		sending,
		emptyMessage
	}: { batch: ApproachBatch | null; waitingCount: number; unlistedDrafts: ProspectApproach[]; sending: ApproachSending; emptyMessage: string } = $props();

	const hasDrafts = $derived(batch !== null && waitingCount > 0);
	const sendingState = $derived(sending.isAutomatic ? 'on, so the weekday run sends each batch without review' : 'off, so every batch waits for someone to approve it');
</script>

<DashboardPanel title="Drafts waiting for review" count={waitingCount}>
	{#snippet actions()}
		{#if batch !== null && hasDrafts}
			<form method="POST" action="?/reject">
				<input type="hidden" name="batchId" value={batch.id} />
				<Button type="submit" look="secondary" isDestructive>Reject the batch</Button>
			</form>
			<form method="POST" action="?/approve">
				<input type="hidden" name="batchId" value={batch.id} />
				<Button type="submit" look="primary">Approve and send</Button>
			</form>
		{/if}
	{/snippet}
	<div class="flex flex-col gap-1 px-6 py-4 text-sm text-chalk-muted">
		<p>{hasDrafts ? 'Each draft sits under its firm above: open Show drafts on a row to read it, change it or take it out.' : emptyMessage}</p>
		<p class="text-xs text-chalk-subtle">
			Automatic sending is {sendingState}. The switch and the daily cap are on <a href="/clients/approaches" class="text-go hover:underline">Approaches</a>.
		</p>
	</div>
	{#each unlistedDrafts as draft (draft.id)}
		<ApproachDraft approach={draft} />
	{/each}
</DashboardPanel>
