<script lang="ts">
	import { photoHrefOf } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
	import type { ArchivedFormFile } from '$lib/legacyArchives/jbb/forms/formFiles';

	let { files }: { files: ArchivedFormFile[] } = $props();
</script>

<ul class="mt-1 space-y-1 text-sm">
	{#each files as file (file.uploadId)}
		<li>
			{#if file.fileId !== null}
				<a href={photoHrefOf(file.fileId)} class="underline hover:text-negative">{file.fileName}</a>
			{:else if file.isDeleted}
				{file.fileName} <span class="text-ink-subtle">— deleted by the portal</span>
			{:else}
				{file.fileName} <span class="text-ink-subtle">— kept, but not opened here</span>
			{/if}
		</li>
	{/each}
</ul>
