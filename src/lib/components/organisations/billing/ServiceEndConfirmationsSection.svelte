<script lang="ts">
	import { enhance } from '$app/forms';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import ServiceEndConfirmationCard from './ServiceEndConfirmationCard.svelte';
	import type { OrganisationServiceEnding } from '$lib/data/serviceEnding/organisationServiceEnding';

	let { serviceEnding }: { serviceEnding: OrganisationServiceEnding } = $props();

	const tracker = new FormTracker();
	const switchSentence = $derived(
		serviceEnding.isSendingAutomatic ? 'Drafts send by themselves each morning, for every client.' : 'Each draft waits for one press, for every client.'
	);
</script>

<DashboardPanel title="End of service">
	{#snippet toolbar()}
		<div class="flex flex-wrap items-center justify-between gap-3">
			<p class="text-sm text-ink-muted">{switchSentence}</p>
			<form method="POST" action="?/switchServiceEndSending" use:enhance={tracker.submit()}>
				<input type="hidden" name="isAutomatic" value={String(!serviceEnding.isSendingAutomatic)} />
				<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{serviceEnding.isSendingAutomatic ? 'Wait for one press' : 'Send by themselves'}</SubmitButton>
			</form>
		</div>
	{/snippet}
	<div class="flex flex-col gap-4">
		{#each serviceEnding.confirmations as confirmation (confirmation.id)}
			<ServiceEndConfirmationCard {confirmation} steps={serviceEnding.steps} />
		{/each}
	</div>
</DashboardPanel>
