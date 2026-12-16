<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedSiteInstruction } from '$lib/legacyArchives/jbb/instructions/siteInstructions';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { instructions }: { instructions: ArchivedSiteInstruction[] } = $props();

	const columns: RecordsColumn<ArchivedSiteInstruction>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'title', label: 'Title' },
		{ key: 'instruction', label: 'Instruction', isWideOnly: true },
		{ key: 'location', label: 'Location', isWideOnly: true },
		{ key: 'raised', label: 'Raised' }
	];
	const emptyMessage = 'No site instructions on this project.';
	const verbalLabel = 'Verbal — confirm in writing';
</script>

<RecordsTable label="Site Instructions" {columns} rows={instructions} keyOf={(instruction) => instruction.instructionId} {emptyMessage}>
	{#snippet cells(instruction)}
		<RecordsCell label="Ref"><span class="font-mono">{instruction.reference}</span></RecordsCell>
		<RecordsCell label="Title">
			{instruction.title}
			{#if instruction.isFromTheDailyLog}
				<span class="block text-xs text-ink-subtle">Given by {instruction.givenBy} on {keptDateOf(instruction.givenOn)} — from the daily log</span>
			{/if}
			{#if instruction.needsWrittenConfirmation}<Badge label={verbalLabel} tone="warning" />{/if}
		</RecordsCell>
		<RecordsCell label="Instruction" isWideOnly><span class="whitespace-pre-wrap">{instruction.instruction}</span></RecordsCell>
		<RecordsCell label="Location" isWideOnly>{instruction.location}</RecordsCell>
		<RecordsCell label="Raised">{keptDateOf(instruction.createdAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
