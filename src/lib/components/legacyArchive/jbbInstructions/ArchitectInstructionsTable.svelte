<script lang="ts">
	import InstructionDocumentLink from './InstructionDocumentLink.svelte';
	import InstructionVariationChips from './InstructionVariationChips.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchitectInstructionRow } from '$lib/legacyArchives/jbb/instructions/architectInstructions';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { instructions }: { instructions: ArchitectInstructionRow[] } = $props();

	const columns: RecordsColumn<ArchitectInstructionRow>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'title', label: 'Title' },
		{ key: 'instructed', label: 'Instructed', isWideOnly: true },
		{ key: 'issuedBy', label: 'Issued by', isWideOnly: true },
		{ key: 'variations', label: 'Variations' },
		{ key: 'document', label: 'Document' }
	];
	const emptyMessage = 'No instructions recorded on this project.';
</script>

<RecordsTable label="Architect's Instructions" {columns} rows={instructions} keyOf={(instruction) => instruction.instructionId} {emptyMessage}>
	{#snippet cells(instruction)}
		<RecordsCell label="Ref">
			<span class="font-mono">{instruction.displayReference}</span>
			{#if instruction.isOwnReferenceShown}<span class="block font-mono text-xs text-ink-subtle">{instruction.reference}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Title">
			{instruction.title}
			{#if instruction.notes !== ''}<span class="block text-xs text-ink-subtle">{instruction.notes}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Instructed" isWideOnly>{keptDateOf(instruction.instructedAt)}</RecordsCell>
		<RecordsCell label="Issued by" isWideOnly>
			{instruction.issuedBy === '' ? '—' : instruction.issuedBy}
			<span class="block text-xs text-ink-subtle">{instruction.sourceName}</span>
		</RecordsCell>
		<RecordsCell label="Variations"><InstructionVariationChips links={instruction.links} /></RecordsCell>
		<RecordsCell label="Document"><InstructionDocumentLink {instruction} /></RecordsCell>
	{/snippet}
</RecordsTable>
