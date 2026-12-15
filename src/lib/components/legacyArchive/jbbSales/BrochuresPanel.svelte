<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import type { ArchivedBrochure } from '$lib/legacyArchives/jbb/sales/marketingRecords';

	let { brochures }: { brochures: ArchivedBrochure[] } = $props();
</script>

<DashboardPanel title="Project brochures">
	<p class="px-6 pt-4 text-sm text-ink-subtle">A case study written from a project's tagged content. A director approved it before it could be downloaded.</p>
	{#each brochures as brochure (brochure.brochureId)}
		<section class="mx-6 space-y-2 border-t border-line py-4 mt-4">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<h3 class="font-display text-sm font-semibold text-ink">{brochure.projectName}</h3>
				<span class="text-sm text-ink-subtle">{brochure.statusLine}</span>
			</div>
			<p class="text-sm font-medium text-ink">{brochure.title}</p>
			<p class="text-sm whitespace-pre-wrap text-ink">{brochure.story}</p>
			<p class="text-xs text-ink-subtle">Drafted from {brochure.contentCount} piece(s) of tagged content.</p>
		</section>
	{:else}
		<EmptyState message="No brochure was drafted." />
	{/each}
</DashboardPanel>
