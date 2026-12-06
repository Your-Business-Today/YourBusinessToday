<script lang="ts">
	import type { Snippet } from 'svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import StatusIcon from '$lib/components/site/StatusIcon.svelte';
	import Skeleton from '$lib/components/site/Skeleton.svelte';

	let {
		title = '',
		count = null,
		id = undefined,
		class: panelClasses = '',
		isPadded = false,
		scrollHeightClass = '',
		isLoading = false,
		errorMessage = '',
		actions,
		toolbar,
		children
	}: {
		title?: string;
		count?: number | string | null;
		id?: string;
		class?: string;
		isPadded?: boolean;
		scrollHeightClass?: string;
		isLoading?: boolean;
		errorMessage?: string;
		actions?: Snippet;
		toolbar?: Snippet;
		children: Snippet;
	} = $props();

	const bodyClasses = $derived(
		['flex min-w-0 flex-col', isPadded ? 'p-6' : '', scrollHeightClass === '' ? '' : `overflow-auto ${scrollHeightClass}`].join(' ')
	);
</script>

<section {id} class={`flex min-w-0 flex-col overflow-hidden rounded-md border border-line bg-surface ${panelClasses}`}>
	{#if title !== ''}
		<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-6 py-4">
			<div class="flex min-w-0 items-center gap-2">
				<h2 class="font-display text-lg font-bold text-ink">{title}</h2>
				{#if count !== null}
					<Badge label={count} />
				{/if}
			</div>
			{#if actions !== undefined}
				<div class="flex flex-wrap items-center gap-2">{@render actions()}</div>
			{/if}
		</div>
	{/if}
	{#if toolbar !== undefined}
		<div class="border-b border-line px-6 py-3">{@render toolbar()}</div>
	{/if}
	{#if errorMessage !== ''}
		<p role="alert" class="flex items-start gap-2 border-b border-line bg-negative-ground px-6 py-3 text-sm font-medium text-negative"><StatusIcon kind="error" class="mt-px h-4 w-4" />{errorMessage}</p>
	{/if}
	<div class={bodyClasses}>
		{#if isLoading}
			<Skeleton />
		{:else}
			{@render children()}
		{/if}
	</div>
</section>
