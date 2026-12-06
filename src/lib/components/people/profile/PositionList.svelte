<script lang="ts">
	import CaptureSourceLink from './CaptureSourceLink.svelte';
	import { heldBetween } from '$lib/data/profileFactDisplay';
	import { positionKindLabels } from '$lib/data/profileFactRules';
	import type { HeldPosition } from '$lib/server/network/profileFactRecords';

	let { positions, captureNames }: { positions: HeldPosition[]; captureNames: Map<string, string> } = $props();
</script>

<ol class="flex flex-col gap-3 text-sm">
	{#each positions as position (position.id)}
		<li class="flex flex-col">
			<span class="text-ink">{position.title ?? positionKindLabels[position.kind]} · {position.organisationName}</span>
			<span class="flex flex-wrap gap-x-3 text-ink-subtle">
				<span>{positionKindLabels[position.kind]}</span>
				<span>{heldBetween(position)}</span>
				<CaptureSourceLink captureId={position.captureId} {captureNames} />
			</span>
		</li>
	{/each}
</ol>
