<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RevisionItem from './RevisionItem.svelte';
	import type { ArchivedRevision } from '$lib/legacyArchives/jbb/documents/archivedRevision';

	let { revisions }: { revisions: ArchivedRevision[] } = $props();
</script>

<DashboardPanel>
	<div class="flex items-center justify-between px-6 pt-4 pb-2">
		<h2 class="text-base font-semibold text-ink">Revision history</h2>
		<span class="text-xs text-ink-subtle">{revisions.length} revisions</span>
	</div>
	{#if revisions.length === 0}
		<p class="px-6 pb-4 text-sm text-ink-subtle italic">No revisions yet.</p>
	{:else}
		<ul class="divide-y divide-line">
			{#each revisions as revision (revision.revisionId)}
				<RevisionItem {revision} />
			{/each}
		</ul>
	{/if}
</DashboardPanel>
