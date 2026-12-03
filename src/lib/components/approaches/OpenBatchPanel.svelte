<script lang="ts">
	import ApproachDraft from './ApproachDraft.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { approachStates } from '$lib/data/approaches/approachRules';
	import type { ApproachBatch, ProspectApproach } from '$lib/data/approaches/approach';

	const batchTitle = 'The batch to review';
	const nothingToReview = 'Nothing waiting for review. A Claude on a schedule drafts approaches here for the firms YBT picked.';

	let {
		batch,
		approaches,
		emptyMessage = nothingToReview,
		title = batchTitle
	}: { batch: ApproachBatch | null; approaches: ProspectApproach[]; emptyMessage?: string; title?: string } = $props();

	const drafts = $derived(approaches.filter((approach) => approach.state === approachStates.drafted));
	const hasDrafts = $derived(drafts.length > 0);
</script>

<DashboardPanel {title} count={drafts.length}>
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
	{#if hasDrafts}
		{#each drafts as approach (approach.id)}
			<ApproachDraft {approach} />
		{/each}
	{:else}
		<p class="px-6 py-8 text-sm text-chalk/60">{emptyMessage}</p>
	{/if}
</DashboardPanel>
