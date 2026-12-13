<script lang="ts">
	import { storedFileHref } from './legacyDataAddresses';
	import type { ArchiveRow, ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';
	import type { ArchivedFile } from '$lib/server/legacyArchives/archivedFileRecord';

	let { projectId, table, row, filesNamed }: { projectId: string; table: ArchiveTable; row: ArchiveRow; filesNamed: Record<string, ArchivedFile> } = $props();
</script>

<dl class="flex flex-col divide-y divide-line">
	{#each table.columns as column (column.name)}
		{@const namedFile = filesNamed[column.name]}
		<div class="flex flex-col gap-1 px-6 py-3 sm:flex-row sm:gap-6">
			<dt class="shrink-0 text-sm font-semibold text-ink-subtle sm:w-56">{column.name}</dt>
			<dd class="flex min-w-0 flex-col gap-1 text-sm text-ink">
				<span class="break-words whitespace-pre-wrap">{row.fields[column.name] ?? ''}</span>
				{#if namedFile !== undefined}
					<a href={storedFileHref(projectId, namedFile.id, false)} data-sveltekit-reload class="text-action">Open {namedFile.fileName}</a>
				{/if}
			</dd>
		</div>
	{/each}
</dl>
