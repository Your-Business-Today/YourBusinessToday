<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { BackgroundRunWatch } from '$lib/client/backgroundRunWatch.svelte';
	import { describePickMoreRun } from '$lib/data/pickedProspects/pickMoreRunLine';
	import type { BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';

	let { run }: { run: BackgroundRun | null } = $props();

	const pickMoreRunAddress = '/clients/pipeline/pick-more-run';
	const tracker = new FormTracker();
	const watch = new BackgroundRunWatch(() => pickMoreRunAddress, () => run);
	const runLine = $derived(describePickMoreRun(watch.run));
</script>

<div class="flex flex-col items-end gap-1">
	<form method="POST" action="?/pickMore" use:enhance={tracker.submit()}>
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Starting…">Pick more now</Button>
	</form>
	{#if runLine !== null}
		<p class="max-w-md text-right text-xs text-ink-muted" aria-live="polite">{runLine}</p>
	{/if}
</div>
