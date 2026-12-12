<script lang="ts">
	import SentFileRow from './SentFileRow.svelte';
	import type { UploadPageFiles } from './uploadPageFiles.svelte';

	let { pageFiles }: { pageFiles: UploadPageFiles } = $props();
</script>

{#if pageFiles.hasFiles}
	<ul class="flex flex-col gap-2" aria-live="polite">
		{#each pageFiles.sentFiles as sentFile (sentFile.key)}
			<SentFileRow
				{sentFile}
				onCancel={() => pageFiles.cancel(sentFile)}
				onDelete={() => pageFiles.remove(sentFile)}
			/>
		{/each}
	</ul>
{/if}
