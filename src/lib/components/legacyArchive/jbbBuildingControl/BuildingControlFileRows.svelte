<script lang="ts">
	import type { ArchivedBuildingControlFile } from '$lib/legacyArchives/jbb/buildingControl/buildingControlFiles';

	let { files, detailOf, emptyMessage }: { files: ArchivedBuildingControlFile[]; detailOf: (file: ArchivedBuildingControlFile) => string; emptyMessage: string } = $props();
</script>

{#if files.length === 0}
	<p class="px-6 py-4 text-sm text-ink-subtle">{emptyMessage}</p>
{:else}
	<ul class="divide-y divide-line">
		{#each files as file (file.fileId)}
			<li class="px-6 py-3 text-sm">
				{#if file.href === null}
					<span class="text-ink-subtle">{file.displayName}</span>
				{:else}
					<a href={file.href} target="_blank" rel="noopener" class="text-ink hover:text-negative">{file.displayName}</a>
				{/if}
				<span class="text-ink-subtle"> — {detailOf(file)}</span>
			</li>
		{/each}
	</ul>
{/if}
