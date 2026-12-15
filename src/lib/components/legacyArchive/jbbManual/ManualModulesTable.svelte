<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { hasPublishedVersion, type ArchivedManualModule } from '$lib/legacyArchives/jbb/manual/archivedManualModule';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { name, modules }: { name: string; modules: ArchivedManualModule[] } = $props();

	const columns: RecordsColumn<ArchivedManualModule>[] = [
		{ key: 'code', label: 'Code' },
		{ key: 'module', label: 'Module' },
		{ key: 'status', label: 'Status' },
		{ key: 'version', label: 'Version', isFigure: true, isWideOnly: true },
		{ key: 'published', label: 'Published', isWideOnly: true },
		{ key: 'owner', label: 'Owner', isWideOnly: true },
		{ key: 'approver', label: 'Approver', isWideOnly: true },
		{ key: 'review', label: 'Next review', isWideOnly: true },
		{ key: 'views', label: 'Views', isWideOnly: true },
		{ key: 'read', label: 'Read', isFigure: true, isWideOnly: true }
	];
</script>

<RecordsTable label={name} {columns} rows={modules} keyOf={(module) => module.moduleId} hrefOf={(module) => module.href} isDense>
	{#snippet cells(module)}
		{@const isPublished = hasPublishedVersion(module)}
		<RecordsCell kind="link" label="Code"><a href={module.href} class="font-mono text-xs">{module.code}</a></RecordsCell>
		<RecordsCell label="Module"><span class="font-medium text-ink">{module.title}</span></RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge label={module.statusLabel} tone={module.statusTone} /></RecordsCell>
		<RecordsCell kind="figure" label="Version" isWideOnly>{module.version}</RecordsCell>
		<RecordsCell label="Published" isWideOnly>{isPublished ? `v${module.publishedVersion}` : '—'}</RecordsCell>
		<RecordsCell label="Owner" isWideOnly>{keptTextOf(module.ownerEmail)}</RecordsCell>
		<RecordsCell label="Approver" isWideOnly>{keptTextOf(module.approverEmail)}</RecordsCell>
		<RecordsCell label="Next review" isWideOnly>{keptDateOf(module.nextReviewAt)}</RecordsCell>
		<RecordsCell label="Views" isWideOnly>{module.viewsLine}</RecordsCell>
		<RecordsCell kind="figure" label="Read" isWideOnly>{isPublished ? module.acknowledgedCount : '—'}</RecordsCell>
	{/snippet}
</RecordsTable>
