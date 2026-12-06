<script module lang="ts">
	export const menuItemClasses =
		'block w-full rounded px-3 py-2 text-left font-display text-sm text-ink-muted transition hover:bg-raised hover:text-ink';
</script>

<script lang="ts">
	import { fly } from 'svelte/transition';
	import type { Snippet } from 'svelte';
	import { menuDrop } from '$lib/client/motion';

	let {
		subjectName,
		menuWidthClass,
		isCompact = false,
		isOpen = $bindable(false),
		children
	}: {
		subjectName: string;
		menuWidthClass: string;
		isCompact?: boolean;
		isOpen?: boolean;
		children: Snippet;
	} = $props();

	let menuElement: HTMLElement | undefined = $state();

	const wideTriggerClasses =
		'inline-flex items-center gap-1 rounded-md border border-line bg-page px-3 py-1.5 font-display text-sm whitespace-nowrap text-ink-muted transition hover:border-action hover:text-action';
	const compactTriggerClasses =
		'inline-flex h-8 w-8 items-center justify-center rounded-full text-lg leading-none text-ink-subtle transition hover:bg-page hover:text-action';
	const triggerClasses = $derived(isCompact ? compactTriggerClasses : wideTriggerClasses);

	function closeOnOutsideClick(event: MouseEvent) {
		if (!isOpen) return;
		if (menuElement?.contains(event.target as Node)) return;
		isOpen = false;
	}
</script>

<svelte:window onclick={closeOnOutsideClick} />

<div class="relative" bind:this={menuElement}>
	<button
		type="button"
		onclick={() => (isOpen = !isOpen)}
		aria-haspopup="menu"
		aria-expanded={isOpen}
		aria-label={`Actions for ${subjectName}`}
		class={triggerClasses}
	>
		{#if isCompact}
			<span aria-hidden="true">⋯</span>
		{:else}
			Actions <span aria-hidden="true" class="text-xs">▾</span>
		{/if}
	</button>
	{#if isOpen}
		<div
			role="menu"
			transition:fly={menuDrop}
			class={`absolute top-full right-0 z-10 mt-2 flex ${menuWidthClass} flex-col rounded-md border
				border-line-strong bg-surface p-1`}
		>
			{@render children()}
		</div>
	{/if}
</div>
