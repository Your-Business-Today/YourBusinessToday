<script lang="ts">
	import { siteMapScreenHref } from './blueprintViews';
	import type { Screen } from '$lib/data/blueprint/siteMap';

	let { screens, projectId }: { screens: Screen[]; projectId: string } = $props();

	const linkClasses =
		'rounded border border-line px-2.5 py-0.5 font-mono text-xs text-ink-muted hover:border-action hover:text-action';
</script>

<section class="flex flex-col gap-1.5">
	<h3 class="font-display text-xs text-ink-subtle">Screens</h3>
	<ul class="flex flex-wrap gap-1.5">
		{#each screens as screen (screen.route)}
			<li><a href={siteMapScreenHref(projectId, screen.route)} class={linkClasses}>{screen.route}</a></li>
		{/each}
	</ul>
</section>
