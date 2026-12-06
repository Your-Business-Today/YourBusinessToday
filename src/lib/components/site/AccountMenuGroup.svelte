<script lang="ts">
	import NavGroupHeading from './NavGroupHeading.svelte';
	import type { NavigationGroup } from './siteNavigation';

	let {
		menuGroup,
		isFirst,
		onNavigate
	}: { menuGroup: NavigationGroup; isFirst: boolean; onNavigate: () => void } = $props();
</script>

{#if !isFirst}
	<div class="my-2 border-t border-line"></div>
	<NavGroupHeading label={menuGroup.label} class="pt-1" />
{/if}
{#each menuGroup.links as menuLink (menuLink.href)}
	<a
		href={menuLink.href}
		onclick={onNavigate}
		class="block rounded-md px-3 py-2 font-display text-sm text-ink-muted transition
			hover:bg-raised hover:text-ink"
	>
		{menuLink.label}
	</a>
{/each}
