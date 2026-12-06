<script lang="ts">
	import { enhance } from '$app/forms';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { SubmitFunction } from '@sveltejs/kit';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import WorkingSpinner from '$lib/components/site/WorkingSpinner.svelte';

	let {
		action,
		fields,
		label,
		isDestructive = false,
		confirmMessage,
		onDone
	}: {
		action: string;
		fields: Record<string, string>;
		label: string;
		isDestructive?: boolean;
		confirmMessage?: string;
		onDone: () => void;
	} = $props();

	const tracker = new FormTracker({ doneNotice: 'Done' });

	const confirmThenSubmit: SubmitFunction = (submitEvent) => {
		const isConfirmed = confirmMessage === undefined || confirm(confirmMessage);
		if (!isConfirmed) {
			submitEvent.cancel();
			onDone();
			return;
		}
		return tracker.submit(onDone)(submitEvent);
	};

	const toneClasses = $derived(
		isDestructive
			? 'text-negative hover:bg-negative-ground hover:text-negative'
			: 'text-ink-muted hover:bg-line hover:text-ink'
	);
</script>

<form method="POST" {action} use:enhance={confirmThenSubmit}>
	{#each Object.entries(fields) as [name, value] (name)}
		<input type="hidden" {name} {value} />
	{/each}
	<button
		type="submit"
		disabled={tracker.isSaving}
		aria-busy={tracker.isSaving}
		class={`flex w-full items-center gap-2 rounded px-3 py-2 text-left font-display text-sm transition
			disabled:cursor-not-allowed ${toneClasses}`}
	>
		{#if tracker.isSaving}
			<WorkingSpinner />
			Working…
		{:else}
			{label}
		{/if}
	</button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
