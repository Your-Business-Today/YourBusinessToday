<script lang="ts">
	import type { RouteShown, RoutePlace } from '$lib/data/routeDisplay';

	let { route, subjectName }: { route: RouteShown | null; subjectName: string } = $props();
</script>

{#snippet place(where: RoutePlace)}
	{#if where.page === null}
		<span class="text-chalk">{where.name}</span>
	{:else}
		<a href={where.page} class="text-chalk hover:text-go hover:underline">{where.name}</a>
	{/if}
{/snippet}

<section class="flex flex-col gap-3">
	<h2 class="font-display text-xl">Warmest way in</h2>
	{#if route === null}
		<p class="text-sm text-chalk/50">
			No route yet from one of our own people to {subjectName}. Hand your Claude a screenshot of mutual connections with one of us and it records them, which makes one.
		</p>
	{:else if route.isOneOfOurs}
		<p class="text-sm text-chalk/70">{@render place(route.start)} is one of our own people.</p>
	{:else}
		<ol class="flex flex-col gap-1 text-sm text-chalk/60">
			<li>{@render place(route.start)} <span class="text-xs">(one of ours)</span></li>
			{#each route.steps as step, index (index)}
				<li class="pl-4">→ {step.phrase} → {@render place(step.reached)}{#if step.isFromRegister}<span class="text-xs"> (from the register)</span>{/if}</li>
			{/each}
		</ol>
	{/if}
</section>
