<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import DocumentProse from '$lib/components/admin/documents/DocumentProse.svelte';
	import OptionalClauseList from '$lib/components/admin/documents/OptionalClauseList.svelte';

	let { data } = $props();

	const { entry } = $derived(data);
</script>

<svelte:head>
	<title>{entry.title} — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16 print:py-0">
	<div class="flex flex-wrap items-center justify-between gap-3 print:hidden">
		<a href="/admin/documents" class="inline-flex items-center gap-1 font-display text-xs text-ink-subtle transition hover:text-ink">
			<LineIcon kind="arrowLeft" class="h-4 w-4 shrink-0" />Client documents
		</a>
		<div class="flex items-center gap-3">
			<button
				type="button"
				onclick={() => window.print()}
				class="font-display text-xs text-ink-subtle underline transition hover:text-ink"
			>
				Print or save as PDF
			</button>
			<a
				href={`/admin/documents/${entry.slug}/download`}
				data-sveltekit-reload
				class="rounded border border-negative px-5 py-2 font-display text-sm text-negative
					transition hover:bg-negative-ground hover:text-ink"
			>
				Download as Word
			</a>
		</div>
	</div>
	<DocumentProse documentHtml={data.documentHtml} />
	<OptionalClauseList clauses={data.optionalClauses} />
</div>
