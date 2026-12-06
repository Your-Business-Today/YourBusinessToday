<script lang="ts">
	import { enhance } from '$app/forms';
	import Badge from '$lib/components/site/Badge.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
	import { isReadyToSend, serviceEndConfirmationStates, type ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
	import type { ExitStep } from '$lib/data/serviceEnding/exitSteps';
	import ServiceEndEmailPreview from './ServiceEndEmailPreview.svelte';
	import ServiceEndExitSteps from './ServiceEndExitSteps.svelte';
	import { serviceEndDateRows } from './serviceEndDateRows';
	import { serviceEndStateBadges } from './serviceEndStateBadges';
	import { recipientLineOf } from './recipientLine';

	let { confirmation, steps }: { confirmation: ServiceEndConfirmation; steps: ExitStep[] } = $props();

	const tracker = new FormTracker();
	const badge = $derived(serviceEndStateBadges[confirmation.state]);
	const isHeld = $derived(confirmation.state === serviceEndConfirmationStates.held);
	const recipientLine = $derived(recipientLineOf(confirmation.recipient));
	const isSent = $derived(confirmation.state === serviceEndConfirmationStates.sent);
	const dateRows = $derived(confirmation.dates === null ? [] : serviceEndDateRows(confirmation.dates));
</script>

<article class="flex flex-col gap-3 border-t border-raised pt-4 first:border-t-0 first:pt-0">
	<header class="flex flex-wrap items-center justify-between gap-3">
		<p class="font-display text-sm text-ink">Service ending {dayInWords(confirmation.endsOn)}</p>
		<Badge label={badge.label} tone={badge.tone} />
	</header>
	{#if isHeld}
		<p class="text-sm text-caution">{confirmation.heldReason}</p>
	{/if}
	{#if dateRows.length > 0}
		<dl class="grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
			{#each dateRows as row (row.label)}
				<div class="flex justify-between gap-3"><dt class="text-ink-muted">{row.label}</dt><dd>{row.day}</dd></div>
			{/each}
		</dl>
	{/if}
	{#if confirmation.email !== null && recipientLine !== null}
		<ServiceEndEmailPreview email={confirmation.email} to={recipientLine} />
	{/if}
	{#if isSent}
		<ServiceEndExitSteps {confirmation} {steps} />
	{/if}
	{#if isReadyToSend(confirmation)}
		<form method="POST" action="?/sendServiceEndConfirmation" use:enhance={tracker.submit()}>
			<input type="hidden" name="confirmationId" value={confirmation.id} />
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Sending…">Send it</SubmitButton>
		</form>
	{/if}
	{#if isHeld}
		<form method="POST" action="?/reworkServiceEndConfirmation" use:enhance={tracker.submit()}>
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Working it out…">Work it out again</SubmitButton>
		</form>
	{/if}
</article>
