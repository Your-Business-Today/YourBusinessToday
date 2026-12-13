<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { keyShownOnce, keyStanding, makeKeyLabel, onlyOwnerMakesKey, reportingKeyTitle } from './errorLogWords';

	let { doorAddress, keyMadeAt, madeKey, isOwner }: { doorAddress: string; keyMadeAt: string | null; madeKey: string | null; isOwner: boolean } = $props();

	const tracker = new FormTracker();
	const madeOn = $derived(keyMadeAt === null ? '' : formatBritishDate(keyMadeAt));
</script>

<DashboardPanel title={reportingKeyTitle} isPadded>
	<div class="flex flex-col gap-3 text-sm text-ink-muted">
		<p>The project’s system reports each error to <code class="break-all text-ink">POST {doorAddress}</code> with its key as a bearer token.</p>
		<p>{keyStanding(keyMadeAt, madeOn)}</p>
		{#if madeKey !== null}
			<p class="font-medium text-ink">{keyShownOnce}</p>
			<code class="rounded bg-raised px-3 py-2 break-all text-ink">{madeKey}</code>
		{/if}
		{#if isOwner}
			<form method="POST" action="?/makeErrorKey" use:enhance={tracker.submit()} class="flex flex-col gap-2">
				<FormErrorNote message={tracker.errorMessage} />
				<div><Button type="submit" isSaving={tracker.isSaving}>{makeKeyLabel(keyMadeAt)}</Button></div>
			</form>
		{:else}
			<p>{onlyOwnerMakesKey}</p>
		{/if}
	</div>
</DashboardPanel>
