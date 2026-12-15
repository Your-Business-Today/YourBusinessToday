<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { statusToneOf } from '$lib/legacyArchives/jbb/variations/variationWords';
	import type { ArchivedVariation } from '$lib/legacyArchives/jbb/variations/archivedVariation';

	let { variation }: { variation: ArchivedVariation } = $props();
</script>

<Badge label={variation.statusName} tone={statusToneOf(variation.status)} />
