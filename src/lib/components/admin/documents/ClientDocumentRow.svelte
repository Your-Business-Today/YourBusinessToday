<script lang="ts">
	import type { ClientDocumentEntry } from '$lib/data/clientDocumentCatalogue';

	let { entry }: { entry: ClientDocumentEntry } = $props();
</script>

<li class="flex flex-wrap items-start justify-between gap-4 px-5 py-4">
	<div class="flex max-w-xl flex-col gap-1">
		<a href={`/admin/documents/${entry.slug}`} class="font-display text-ink hover:text-negative">
			{entry.title}
		</a>
		<p class="text-sm text-ink-subtle">{entry.summary}</p>
	</div>
	<div class="flex items-center gap-3">
		<a
			href={`/admin/documents/${entry.slug}`}
			class="font-display text-xs text-ink-subtle underline transition hover:text-ink"
		>
			Read
		</a>
		<a
			href={`/admin/documents/${entry.slug}/download`}
			data-sveltekit-reload
			class="rounded border border-line px-4 py-1.5 font-display text-xs text-ink
				transition hover:border-line-strong"
		>
			Word
		</a>
	</div>
</li>
