<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedMarketingTag } from '$lib/legacyArchives/jbb/sales/marketingTags';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { projectName, tags }: { projectName: string; tags: ArchivedMarketingTag[] } = $props();

	const columns: RecordsColumn<ArchivedMarketingTag>[] = [
		{ key: 'content', label: 'Content' },
		{ key: 'tagged', label: 'Tagged' }
	];
</script>

<RecordsTable label={`Tagged on ${projectName}`} {columns} rows={tags} keyOf={(tag) => tag.tagId}>
	{#snippet cells(tag)}
		<RecordsCell label="Content">
			<span class="flex items-center gap-3">
				{#if tag.photoHref !== null}
					<img src={tag.photoHref} alt={tag.title} loading="lazy" class="h-14 w-20 rounded object-cover" />
				{/if}
				<span class="min-w-0">
					<span class="block text-ink">{tag.title}</span>
					<span class="block text-xs text-ink-subtle">{tag.detail}</span>
				</span>
			</span>
		</RecordsCell>
		<RecordsCell label="Tagged">
			<span class="block">{keptDateOf(tag.taggedAt)}</span>
			<span class="block text-xs text-ink-subtle">{tag.taggedByEmail}</span>
		</RecordsCell>
	{/snippet}
</RecordsTable>
