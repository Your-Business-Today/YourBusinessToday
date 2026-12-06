<script lang="ts">
	import type { Snippet } from 'svelte';
	import SavedTick from './SavedTick.svelte';
	import WorkingSpinner from './WorkingSpinner.svelte';

	let {
		isSaving,
		isSaved,
		savingLabel,
		savedLabel,
		children
	}: { isSaving: boolean; isSaved: boolean; savingLabel: string; savedLabel: string; children: Snippet } = $props();
</script>

{#if isSaving}
	<WorkingSpinner />
	{savingLabel}
{:else if isSaved}
	<SavedTick />
	{savedLabel}
{:else}
	{@render children()}
{/if}
