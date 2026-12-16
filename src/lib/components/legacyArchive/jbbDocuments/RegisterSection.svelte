<script lang="ts">
	import DocumentsTable from './DocumentsTable.svelte';
	import type { DocumentsPage } from '$lib/server/legacyArchives/jbb/documents/documentsPage';

	type Section = DocumentsPage['sections'][number];

	let { section }: { section: Section } = $props();

	const indentClassesByDepth = ['pl-6', 'pl-10', 'pl-14', 'pl-18'];
	const deepestIndent = indentClassesByDepth.length - 1;
	const indentClasses = $derived(indentClassesByDepth[Math.min(section.depth, deepestIndent)]);
	const emptyMessage = 'No documents in this folder.';
</script>

<section class="border-t border-line first:border-t-0">
	<h2 class={['flex items-baseline gap-2 pr-6 pt-4 pb-2 text-base font-semibold text-ink', indentClasses]}>
		{section.name}
		<span class="text-sm font-normal text-ink-subtle">{section.subtreeCount}</span>
	</h2>
	<DocumentsTable label={section.name} rows={section.rows} {emptyMessage} />
</section>
