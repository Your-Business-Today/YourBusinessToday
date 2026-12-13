<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { cardDayOf } from '$lib/legacyArchives/jbb/progress/progressDates';
	import { dayOfUpdate } from '$lib/legacyArchives/jbb/progress/archivedProgressUpdate';
	import { siteNotesHrefOf, type SiteNotesOnSite } from '$lib/legacyArchives/jbb/progress/siteNotes';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { siteNotes }: { siteNotes: SiteNotesOnSite[] } = $props();

	const columns: RecordsColumn<SiteNotesOnSite>[] = [
		{ key: 'date', label: 'Date of works' },
		{ key: 'site', label: 'Site' },
		{ key: 'author', label: 'Written by' },
		{ key: 'notes', label: 'Notes', isWideOnly: true },
		{ key: 'onSite', label: 'On site', isWideOnly: true },
		{ key: 'photos', label: 'Photos', isFigure: true, isWideOnly: true }
	];
</script>

<RecordsTable label="Site notes" {columns} rows={siteNotes} keyOf={(notes) => notes.progressUpdateId} hrefOf={siteNotesHrefOf} emptyMessage="No site notes recorded.">
	{#snippet cells(notes)}
		<RecordsCell label="Date of works">{cardDayOf(dayOfUpdate(notes))}</RecordsCell>
		<RecordsCell label="Site">
			<span class="flex flex-col">{notes.siteName}<span class="font-mono text-xs text-ink-subtle">{notes.siteReference}</span></span>
		</RecordsCell>
		<RecordsCell label="Written by">{notes.createdByEmail}</RecordsCell>
		<RecordsCell label="Notes" isWideOnly><span class="line-clamp-3 whitespace-pre-line">{notes.description}</span></RecordsCell>
		<RecordsCell label="On site" isWideOnly>{notes.onSiteLine}</RecordsCell>
		<RecordsCell kind="figure" label="Photos" isWideOnly>{notes.photoCount}</RecordsCell>
	{/snippet}
</RecordsTable>
