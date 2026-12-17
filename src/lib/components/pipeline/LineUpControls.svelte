<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';

	type LineUpProps = { companyNumber: string; isLinedUp: boolean; sendOn: string | null; nextSending: string };

	let { companyNumber, isLinedUp, sendOn, nextSending }: LineUpProps = $props();

	const tracker = new FormTracker();
	const action = $derived(isLinedUp ? '?/standDown' : '?/lineUp');
	const whenItGoes = $derived(sendOn === null ? `it goes in the next sending, ${nextSending}` : `it waits until ${formatUkDateTime(sendOn)} and goes in the first sending after`);
</script>

<form method="POST" {action} use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-3">
	<input type="hidden" name="companyNumber" value={companyNumber} />
	{#if isLinedUp}
		<Button type="submit" look="secondary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Standing down…">Stand down</Button>
		<span class="text-xs text-positive">Lined up: {whenItGoes}.</span>
	{:else}
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Lining up…">Line up to send</Button>
	{/if}
</form>
