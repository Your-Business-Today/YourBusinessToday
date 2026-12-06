<script lang="ts">
	import { enhance } from '$app/forms';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
	import { longestExitStepDetail } from '$lib/data/serviceEnding/exitStepRefusal';
	import ServiceEndEmailPreview from './ServiceEndEmailPreview.svelte';
	import { detailPrompts, type ExitStepRow } from './exitStepRows';

	let { confirmationId, row }: { confirmationId: string; row: ExitStepRow } = $props();

	const tracker = new FormTracker();
	const taken = $derived(row.taken);
	const detailPrompt = $derived(detailPrompts[row.kind] ?? '');
</script>

<li class="flex flex-col gap-2 text-sm">
	<div class="flex flex-wrap justify-between gap-3">
		<span>{row.label}</span>
		<span class="text-ink-muted">due {row.dueDay}</span>
	</div>
	{#if taken !== null}
		<p class="text-ink-subtle">Done {dayInWords(taken.doneOn)}. {taken.detail}</p>
		{#if taken.email !== null && taken.recipientEmail !== null}
			<ServiceEndEmailPreview email={taken.email} to={taken.recipientEmail} />
		{/if}
	{:else}
		<form method="POST" action="?/takeServiceEndStep" class="flex flex-wrap items-end gap-2" use:enhance={tracker.submit()}>
			<input type="hidden" name="confirmationId" value={confirmationId} />
			<input type="hidden" name="kind" value={row.kind} />
			{#if row.needsDetail}
				<FormField label={detailPrompt} class="min-w-64 flex-1">
					<input name="detail" required maxlength={longestExitStepDetail} />
				</FormField>
			{/if}
			<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{row.pressLabel}</SubmitButton>
		</form>
	{/if}
</li>
