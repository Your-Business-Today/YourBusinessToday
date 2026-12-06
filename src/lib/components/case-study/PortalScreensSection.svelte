<script lang="ts">
	import PortalScreenCard from './PortalScreenCard.svelte';
	import { constructionPortalScreens, demoPortalUrl } from '$lib/data/portalScreens';
</script>

<section class="mx-auto max-w-6xl px-6 py-20 md:py-24">
	<p class="font-display text-sm text-action">The portal</p>
	<h2 class="mt-5 font-display text-3xl leading-tight font-medium md:text-4xl">
		The construction company's portal, screen by screen.
	</h2>
	<p class="mt-6 max-w-3xl text-ink-muted">
		Taken from its demo copy, so every name, address and figure is invented, but the screens are
		the ones the team work in.
	</p>
	<div class="mt-12 grid gap-12 md:grid-cols-2">
		{#each constructionPortalScreens as screen (screen.id)}
			<PortalScreenCard {screen} />
		{/each}
	</div>
	<div class="mt-12 flex flex-wrap items-center gap-6">
		<a
			href={demoPortalUrl}
			class="rounded border border-action px-6 py-2.5 font-display text-sm text-action
				transition hover:bg-information-ground hover:text-ink"
		>
			Look around the demo portal
		</a>
		<a
			href="/demo"
			class="font-display text-sm text-ink-subtle underline-offset-4 transition hover:text-ink
				hover:underline"
		>
			Try one with your own Claude
		</a>
	</div>
</section>
