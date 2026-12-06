<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	let { companyNumber, isLinedUp, nextSending }: { companyNumber: string; isLinedUp: boolean; nextSending: string } = $props();

	const tracker = new FormTracker();
	const action = $derived(isLinedUp ? '?/standDown' : '?/lineUp');
</script>

<form method="POST" {action} use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-3">
	<input type="hidden" name="companyNumber" value={companyNumber} />
	{#if isLinedUp}
		<Button type="submit" look="secondary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Standing down…">Stand down</Button>
		<span class="text-xs text-positive">Lined up: it goes in the next sending, {nextSending}.</span>
	{:else}
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Lining up…">Line up to send</Button>
	{/if}
</form>
