<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { officialFormItemsOf, type OfficialFormItem, officialFormSectionsOf } from '$lib/legacyArchives/jbb/requests/requestOfficialForm';
	import type { ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';

	let { request, items }: { request: ArchivedRequest; items: Record<string, string>[] } = $props();

	const formItems = $derived(officialFormItemsOf(items));
	const sections = $derived(officialFormSectionsOf(request));
	const columns: RecordsColumn<OfficialFormItem>[] = [
		{ key: 'item', label: 'Item' },
		{ key: 'drawing', label: 'Drawing ref', isWideOnly: true },
		{ key: 'member', label: 'Member / area', isWideOnly: true },
		{ key: 'query', label: 'Query' },
		{ key: 'response', label: 'Response' }
	];
</script>

<div class="flex flex-col gap-4 px-6 py-4">
	{#if formItems.length > 0}
		<RecordsTable label="Items" {columns} rows={formItems} keyOf={(item) => item.position}>
			{#snippet cells(item)}
				<RecordsCell label="Item">{item.position}</RecordsCell>
				<RecordsCell label="Drawing ref" isWideOnly>{item.drawingRef}</RecordsCell>
				<RecordsCell label="Member / area" isWideOnly>{item.memberOrArea}</RecordsCell>
				<RecordsCell label="Query"><span class="whitespace-pre-line">{item.query}</span></RecordsCell>
				<RecordsCell label="Response"><span class="whitespace-pre-line">{item.response}</span></RecordsCell>
			{/snippet}
		</RecordsTable>
	{/if}
	{#each sections as section (section.heading)}
		<div class="flex flex-col gap-1">
			<h3 class="text-sm font-semibold text-ink-subtle">{section.heading}</h3>
			<p class="text-sm whitespace-pre-line text-ink">{section.text}</p>
		</div>
	{/each}
	{#if formItems.length === 0 && sections.length === 0}
		<p class="text-sm text-ink-subtle">No itemised queries yet. The issued document carries the detail above only.</p>
	{/if}
</div>
