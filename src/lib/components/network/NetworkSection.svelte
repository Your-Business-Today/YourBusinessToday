<script lang="ts">
	import CaptureSourceLink from '$lib/components/people/profile/CaptureSourceLink.svelte';
	import WarmestRouteSection from './WarmestRouteSection.svelte';
	import type { RouteShown } from '$lib/data/routeDisplay';
	import { connectionPhrase, endPage, otherEnd } from '$lib/data/connectionDisplay';
	import type { HeldConnection } from '$lib/server/network/connectionRecord';

	let {
		connections,
		subjectId,
		captureNames = new Map(),
		route
	}: {
		connections: HeldConnection[];
		subjectId: string;
		captureNames?: Map<string, string>;
		route?: { shown: RouteShown | null; subjectName: string };
	} = $props();

	const shown = $derived(connections.map((connection) => ({ connection, other: otherEnd(connection, subjectId) })));
</script>

<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">Network</h2>
	{#if shown.length === 0}
		<p class="text-sm text-ink-subtle">
			Nobody yet. Hand your Claude a screenshot of mutual connections, a team page or recommendations and it records who they know.
		</p>
	{/if}
	<ul class="flex flex-col gap-2 text-sm">
		{#each shown as { connection, other } (connection.id)}
			{@const page = endPage(other)}
			<li class="flex flex-wrap gap-x-3 text-ink-subtle">
				{#if page === null}
					<span class="text-ink">{other.name}</span>
				{:else}
					<a href={page} class="text-ink hover:text-negative">{other.name}</a>
				{/if}
				<span>{connectionPhrase(connection)}</span>
				{#if connection.captureId !== null}
					<CaptureSourceLink captureId={connection.captureId} {captureNames} />
				{/if}
			</li>
		{/each}
	</ul>
</section>

{#if route !== undefined}
	<WarmestRouteSection route={route.shown} subjectName={route.subjectName} />
{/if}
