<script lang="ts">
	import type { Snippet } from 'svelte';
	import { invalidateAll } from '$app/navigation';
	import Button from './Button.svelte';
	import LineIcon from './LineIcon.svelte';
	import StatusIcon from './StatusIcon.svelte';
	import { emptyStateIcons, emptyStateKinds, emptyStateTitles, type EmptyStateKind } from './emptyStateKinds';

	let {
		message,
		title,
		kind = 'nothingYet',
		action
	}: { message: string; title?: string; kind?: EmptyStateKind; action?: Snippet } = $props();

	const shownTitle = $derived(title ?? emptyStateTitles[kind]);
	const isCouldNotLoad = $derived(kind === emptyStateKinds.couldNotLoad);
</script>

<div class="flex flex-col items-center gap-3 px-6 py-12 text-center">
	{#if isCouldNotLoad}
		<StatusIcon kind="error" class="h-8 w-8 text-negative" />
	{:else}
		<LineIcon kind={emptyStateIcons[kind as keyof typeof emptyStateIcons]} class="h-8 w-8 text-ink-subtle" />
	{/if}
	{#if shownTitle !== ''}
		<h3 class="font-display text-lg font-bold text-ink">{shownTitle}</h3>
	{/if}
	<p class="mx-auto max-w-prose text-sm text-ink-muted">{message}</p>
	{#if action !== undefined}
		<div class="mt-1 flex flex-wrap justify-center gap-2">{@render action()}</div>
	{:else if isCouldNotLoad}
		<div class="mt-1"><Button onclick={() => invalidateAll()}>Try again</Button></div>
	{/if}
</div>
