<script lang="ts">
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import WorkingSpinner from '$lib/components/site/WorkingSpinner.svelte';
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { enhance } from '$app/forms';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { AcceptanceCriterion } from '$lib/server/projects/criterionRecord';

	let { criterion }: { criterion: AcceptanceCriterion } = $props();

	const tracker = new FormTracker();
</script>

<li class="flex flex-wrap items-center gap-3 px-4 py-2.5" aria-busy={tracker.isSaving}>
	<form method="POST" action="?/setCriterionMet" use:enhance={tracker.submit()}>
		<input type="hidden" name="criterionId" value={criterion.id} />
		<input type="hidden" name="isMet" value={criterion.isMet ? 'false' : 'true'} />
		<button
			type="submit"
			disabled={tracker.isSaving}
			aria-label={criterion.isMet ? 'Mark as not met' : 'Mark as met'}
			class={`flex h-6 w-6 items-center justify-center rounded-full border text-xs transition
				${criterion.isMet ? 'border-positive bg-positive-ground text-positive' : 'border-line text-ink-faint hover:border-action'}`}
		>
			{#if tracker.isSaving}<WorkingSpinner />{:else if criterion.isMet}<LineIcon kind="tick" class="h-3.5 w-3.5 shrink-0" />{/if}
		</button>
	</form>
	<p class={`flex-1 text-sm ${criterion.isMet ? 'text-ink-subtle line-through' : 'text-ink'}`}>
		{criterion.description}
	</p>
	<form method="POST" action="?/deleteCriterion" use:enhance={tracker.submit()}>
		<input type="hidden" name="criterionId" value={criterion.id} />
		<button
			type="submit"
			disabled={tracker.isSaving}
			aria-label="Delete criterion"
			class="inline-flex items-center gap-1 px-1 text-ink-faint transition hover:text-negative"
		>
			<LineIcon kind="close" class="h-4 w-4 shrink-0" />
		</button>
	</form>
	{#if tracker.errorMessage !== null}
		<div class="basis-full"><FormErrorNote message={tracker.errorMessage} /></div>
	{/if}
</li>
