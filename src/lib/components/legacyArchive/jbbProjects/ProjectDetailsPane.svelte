<script lang="ts">
	import ArchivedLabelledList from './ArchivedLabelledList.svelte';
	import { createdOnOf, projectDetailTilesOf } from '$lib/legacyArchives/jbb/projects/projectDetailTiles';
	import type { ArchivedProject } from '$lib/legacyArchives/jbb/projects/archivedProject';

	let { project }: { project: ArchivedProject } = $props();

	const createdOn = $derived(createdOnOf(project));
</script>

<ArchivedLabelledList items={projectDetailTilesOf(project)} />
{#if createdOn !== ''}
	<p class="border-t border-line px-6 py-3 text-sm text-ink-subtle">Created {createdOn}</p>
{/if}
