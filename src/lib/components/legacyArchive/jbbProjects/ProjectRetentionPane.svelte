<script lang="ts">
	import ArchivedFieldsPane from './ArchivedFieldsPane.svelte';
	import ValuationDueBadge from './ValuationDueBadge.svelte';
	import type { ArchivedProjectListing } from '$lib/legacyArchives/jbb/projects/archivedProjectsListed';

	let { project, retention }: { project: ArchivedProjectListing; retention: Record<string, string> | null } = $props();
</script>

<dl class="grid gap-x-6 gap-y-3 border-b border-line px-6 py-4 sm:grid-cols-2">
	<div class="flex flex-col gap-0.5">
		<dt class="text-sm font-semibold text-ink-subtle">Next valuation</dt>
		<dd class="text-sm text-ink"><ValuationDueBadge listing={project} /></dd>
	</div>
	<div class="flex flex-col gap-0.5">
		<dt class="text-sm font-semibold text-ink-subtle">Valuation cycle</dt>
		<dd class="text-sm text-ink">{project.cycleName}</dd>
	</div>
</dl>
<ArchivedFieldsPane fields={retention} emptyTitle="No retention terms were kept" />
