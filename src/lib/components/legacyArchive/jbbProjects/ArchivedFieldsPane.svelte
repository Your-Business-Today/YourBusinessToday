<script lang="ts">
	import ArchivedLabelledList from './ArchivedLabelledList.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import { archivedFieldListOf } from '$lib/legacyArchives/jbb/projects/archivedFieldList';

	let { fields, emptyTitle }: { fields: Record<string, string> | null; emptyTitle: string } = $props();
</script>

{#if fields === null}
	<EmptyState title={emptyTitle} message="The export kept nothing for this project here." />
{/if}
{#if fields !== null}
	<ArchivedLabelledList items={archivedFieldListOf(fields)} />
{/if}
