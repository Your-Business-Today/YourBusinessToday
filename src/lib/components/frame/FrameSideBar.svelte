<script lang="ts">
	import BrandWordmark from '$lib/components/site/BrandWordmark.svelte';
	import FrameNavFolder from './FrameNavFolder.svelte';
	import FrameNavLink from './FrameNavLink.svelte';
	import FramePickers from './FramePickers.svelte';
	import FrameSignedIn from './FrameSignedIn.svelte';
	import { hasOrganisationsToPick, type FramePicks } from './framePicks';
	import type { FrameView } from './frameView';

	let {
		view,
		signedInAs,
		picks
	}: { view: FrameView; signedInAs: string; picks: FramePicks | null } = $props();
</script>

<div class="flex h-full flex-col gap-6 px-4 pb-6">
	<a href={view.homePath} class="-mx-4 flex h-14 shrink-0 items-center gap-3 bg-band pr-14 pl-4 md:pr-4">
		<BrandWordmark fontSize={22} isOnBand />
		<span class="truncate text-sm font-medium text-band-muted">Your Business Today</span>
	</a>
	{#if hasOrganisationsToPick(picks)}
		<div class="flex flex-col gap-2"><FramePickers {picks} /></div>
	{/if}
	<nav aria-label="Portal" class="-mx-1 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-1">
		{#each view.sections as section (section.key)}
			{#if section.folder === null}
				{#each section.links as link (link.href)}
					<FrameNavLink {link} isCurrent={link.href === view.currentHref} />
				{/each}
			{:else}
				<FrameNavFolder {section} folder={section.folder} currentHref={view.currentHref} />
			{/if}
		{/each}
	</nav>
	<FrameSignedIn {signedInAs} />
</div>
