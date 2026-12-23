<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FollowUpModal from './FollowUpModal.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { describeFollowUp, followUpCountRefusal, waitingFollowUp, type FollowUp } from '$lib/data/followUps/followUp';

	let { companyNumber, followUps, canFollowUp }: { companyNumber: string; followUps: FollowUp[]; canFollowUp: boolean } = $props();

	const waiting = $derived(waitingFollowUp(followUps));
	const canWrite = $derived(canFollowUp && followUpCountRefusal(followUps) === null);
	const tracker = new FormTracker({ doneNotice: 'Follow-up sent' });
</script>

<div class="flex min-w-0 flex-col gap-4 border-t border-line p-6">
	<div class="flex flex-wrap items-center justify-between gap-2">
		<h3 class="font-display text-xs font-semibold text-ink-subtle">Follow-ups, in the same thread</h3>
		{#if canWrite}
			<FollowUpModal {companyNumber} body={waiting?.body ?? ''} />
		{/if}
	</div>
	{#each followUps as followUp, index (followUp.id)}
		<p class="font-display text-sm font-semibold text-ink">{describeFollowUp(followUp, index + 1)}</p>
		<p class="text-sm wrap-anywhere whitespace-pre-line text-ink-muted">{followUp.body}</p>
	{:else}
		<p class="text-sm text-ink-subtle">None written yet.</p>
	{/each}
	{#if canFollowUp && waiting !== null}
		<form method="POST" action="?/sendFollowUp" use:enhance={tracker.submit()} class="flex flex-col items-start gap-2">
			<input type="hidden" name="companyNumber" value={companyNumber} />
			<Button type="submit" look="secondary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Sending…">Send follow-up</Button>
			<FormErrorNote message={tracker.errorMessage} />
		</form>
	{/if}
</div>
