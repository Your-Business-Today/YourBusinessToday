<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { whenLinedUpGoes } from '$lib/data/approaches/describeLineUp';

	let { linedUpCount, readyCount, roomToday }: { linedUpCount: number; readyCount: number; roomToday: number } = $props();

	const tracker = new FormTracker();
	const roomToLineUp = $derived(Math.max(0, Math.min(roomToday, readyCount) - linedUpCount));
</script>

<form method="POST" action="?/lineUpTodays" use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-3">
	{#if roomToLineUp > 0}
		<Button type="submit" look="secondary" isSaving={tracker.isSaving} savingLabel="Lining up…">Line up the top {roomToLineUp}</Button>
	{/if}
	<span class="text-xs text-chalk-subtle" title={whenLinedUpGoes}>{linedUpCount} lined up, going out hourly from 9am to 5pm on working days.</span>
</form>
