<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import SendOnFields from './SendOnFields.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { TickedFirms } from '$lib/client/tickedFirms.svelte';

	let { ticked, shown }: { ticked: TickedFirms; shown: string[] } = $props();

	const tracker = new FormTracker();
	const tickedShown = $derived(ticked.tickedOf(shown));
	const tickedCount = $derived(tickedShown.length);
	const hasTicked = $derived(tickedCount > 0);
	const isAllTicked = $derived(tickedCount === shown.length);
</script>

<form method="POST" action="?/lineUpTicked" use:enhance={tracker.submit(() => ticked.clear())} class="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2">
	{#each tickedShown as companyNumber (companyNumber)}
		<input type="hidden" name="companyNumber" value={companyNumber} />
	{/each}
	{#if hasTicked}
		<SendOnFields />
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Lining up…">Line up the {tickedCount} ticked</Button>
		<Button look="ghost" onclick={() => ticked.clear()}>Clear</Button>
	{/if}
	{#if !isAllTicked}
		<Button look="ghost" onclick={() => ticked.tickAll(shown)}>Tick all {shown.length} shown</Button>
	{/if}
</form>
