<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { sendingHoursInWords } from '$lib/data/approaches/sendingHours';

	let { companyNumber, isLinedUp }: { companyNumber: string; isLinedUp: boolean } = $props();

	const tracker = new FormTracker();
	const action = $derived(isLinedUp ? '?/standDown' : '?/lineUp');
</script>

<form method="POST" {action} use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-3">
	<input type="hidden" name="companyNumber" value={companyNumber} />
	{#if isLinedUp}
		<span class="text-sm text-go" title={`It goes out in the hourly sending, ${sendingHoursInWords}.`}>Lined up to go</span>
		<Button type="submit" look="secondary" isSaving={tracker.isSaving} savingLabel="Standing down…">Stand down</Button>
	{:else}
		<Button type="submit" look="secondary" isSaving={tracker.isSaving} savingLabel="Lining up…">Line up to send</Button>
	{/if}
</form>
