<script lang="ts">
	import { enhance } from '$app/forms';
	import ContractPositionItem from './ContractPositionItem.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { ContractPosition } from '$lib/projectDocuments/positions/contractPosition';

	let { positions }: { positions: ContractPosition[] } = $props();

	const starterTracker = new FormTracker({ doneNotice: 'Added' });
	const hasPositions = $derived(positions.length > 0);
</script>

<DashboardPanel title="Our contract positions" isPadded>
	{#if hasPositions}
		<ul class="flex flex-col divide-y divide-line">
			{#each positions as position (position.id)}
				<ContractPositionItem {position} />
			{/each}
		</ul>
	{:else}
		<p class="text-sm text-ink-subtle">No positions yet. Start from the stances most UK service businesses hold, then change them to your own.</p>
		<form method="POST" action="?/useStarterPositions" use:enhance={starterTracker.submit()}>
			<FormErrorNote message={starterTracker.errorMessage} />
			<SubmitButton isSaving={starterTracker.isSaving} isSaved={starterTracker.isSaved} savingLabel="Adding…">Start from our starter positions</SubmitButton>
		</form>
	{/if}
</DashboardPanel>
