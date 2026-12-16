<script lang="ts">
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import DocumentFile from './DocumentFile.svelte';
	import type { FirmDocument } from '$lib/legacyArchives/jbb/directory/firmDocuments';

	let { documents }: { documents: FirmDocument[] } = $props();
</script>

<details class="border-t border-line px-6 py-3">
	<summary class="cursor-pointer text-xs text-ink-subtle">Previous versions ({documents.length})</summary>
	<ul class="mt-2 flex flex-col gap-1">
		{#each documents as document (document.documentId)}
			<li class="text-xs text-ink-subtle">
				{document.kind} v{document.version} —
				<DocumentFile {document} />
				· replaced {keptDateOf(document.replacedOn)}
			</li>
		{/each}
	</ul>
</details>
