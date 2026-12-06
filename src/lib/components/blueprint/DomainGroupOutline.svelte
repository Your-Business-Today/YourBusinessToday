<script lang="ts">
	import { groupOutlineDashes } from '$lib/data/blueprint/domainNodeShapes';
	import type { PlacedGroup } from '$lib/data/blueprint/domainLayout';

	let { placed }: { placed: PlacedGroup } = $props();

	const titleInset = { x: 10, y: 17 };
</script>

<g>
	<title>{placed.fullTitle}</title>
	<rect
		x={placed.x}
		y={placed.y}
		width={placed.width}
		height={placed.height}
		rx="10"
		fill="none"
		stroke-dasharray={groupOutlineDashes}
		class="stroke-line-strong"
	/>
	<text x={placed.x + titleInset.x} y={placed.y + titleInset.y} class="fill-ink-subtle text-xs italic">{placed.title}</text>
</g>
