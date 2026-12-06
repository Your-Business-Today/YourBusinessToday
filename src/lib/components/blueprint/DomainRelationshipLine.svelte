<script lang="ts">
	import { relationshipKinds, type DomainRelationship, type RelationshipKind } from '$lib/data/blueprint/domainModel';
	import { relationshipDashes } from '$lib/data/blueprint/domainNodeShapes';
	import { relationshipPath } from '$lib/data/blueprint/relationshipPath';
	import type { PlacedEntity } from '$lib/data/blueprint/domainLayout';

	let {
		relationship,
		from,
		to,
		isHighlighted
	}: { relationship: DomainRelationship; from: PlacedEntity; to: PlacedEntity; isHighlighted: boolean } = $props();

	const highlightColours: Record<RelationshipKind, string> = {
		[relationshipKinds.containment]: 'stroke-positive',
		[relationshipKinds.reference]: 'stroke-caution',
		[relationshipKinds.marks]: 'stroke-line-strong'
	};

	function lineColour(): string {
		if (!isHighlighted) return 'stroke-line';
		return highlightColours[relationship.kind];
	}
</script>

<path
	d={relationshipPath(from, to)}
	fill="none"
	stroke-width={isHighlighted ? 2 : 1}
	stroke-dasharray={relationshipDashes[relationship.kind]}
	class={`pointer-events-none transition ${lineColour()}`}
/>
