<script lang="ts">
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import VariationStatusPill from './VariationStatusPill.svelte';
	import { registerHrefOf } from '$lib/legacyArchives/jbb/variations/variationRegister';
	import type { ArchivedVariation } from '$lib/legacyArchives/jbb/variations/archivedVariation';

	let { variation }: { variation: ArchivedVariation } = $props();
</script>

<a href={registerHrefOf(variation.projectId)} class="text-sm text-ink-subtle hover:text-ink">← Variations</a>
<div class="flex flex-wrap items-center gap-2">
	<span class="font-mono text-sm text-ink">{variation.displayNumber}</span>
	<VariationStatusPill {variation} />
</div>
<PageTitle size="compact">{variation.title}</PageTitle>
