<script lang="ts">
	import { menuItemClasses } from '$lib/components/site/ActionsMenu.svelte';
	import { panelButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import type { GoogleSearch } from '$lib/data/pipeline/googleSearches';

	let { searches }: { searches: GoogleSearch[] } = $props();

	let menuElement: HTMLDetailsElement | undefined = $state();

	function closeOnOutsideClick(event: MouseEvent): void {
		if (menuElement === undefined || menuElement.contains(event.target as Node)) return;
		menuElement.open = false;
	}
</script>

<svelte:window onclick={closeOnOutsideClick} />

<details bind:this={menuElement} class="relative">
	<summary class={`list-none ${panelButtonClasses}`}>Search Google <span aria-hidden="true" class="text-xs">▾</span></summary>
	<div role="menu" class="absolute top-full left-0 z-10 mt-2 flex w-72 flex-col rounded-lg border border-hairline-strong bg-carriage p-1">
		{#each searches as search (search.href)}
			<a role="menuitem" href={search.href} target="_blank" rel="noopener noreferrer" class={menuItemClasses}>{search.label}</a>
		{/each}
	</div>
</details>
