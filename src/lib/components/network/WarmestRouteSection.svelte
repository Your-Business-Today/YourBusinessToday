<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import type { RouteShown, RoutePlace } from '$lib/data/routeDisplay';

	let { route, subjectName }: { route: RouteShown | null; subjectName: string } = $props();
</script>

{#snippet place(where: RoutePlace)}
	{#if where.page === null}
		<span class="text-ink">{where.name}</span>
	{:else}
		<a href={where.page} class="text-ink hover:text-action hover:underline">{where.name}</a>
	{/if}
{/snippet}

<section class="flex flex-col gap-3">
	<h2 class="font-display text-xl">Warmest way in</h2>
	{#if route === null}
		<p class="text-sm text-ink-subtle">
			No route yet from one of our own people to {subjectName}. Hand your Claude a screenshot of mutual connections with one of us and it records them, which makes one.
		</p>
	{:else if route.isOneOfOurs}
		<p class="text-sm text-ink-muted">{@render place(route.start)} is one of our own people.</p>
	{:else}
		<ol class="flex flex-col gap-1 text-sm text-ink-subtle">
			<li>{@render place(route.start)} <span class="text-xs">(one of ours)</span></li>
			{#each route.steps as step, index (index)}
				<li class="flex flex-wrap items-center gap-1 pl-4"><LineIcon kind="arrowRight" class="h-4 w-4 shrink-0" /> {step.phrase} <LineIcon kind="arrowRight" class="h-4 w-4 shrink-0" /> {@render place(step.reached)}{#if step.isFromRegister}<span class="text-xs"> (from the register)</span>{/if}</li>
			{/each}
		</ol>
	{/if}
</section>
