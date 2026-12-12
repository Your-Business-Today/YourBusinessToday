<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { detailsOpening, wasProject, type Idea } from '$lib/data/ideas/idea';
	import { ideaCategoryLabels } from '$lib/data/ideas/ideaRules';
	import { ideaDialogKinds, type IdeaDialogKind } from '$lib/client/ideaDialogs.svelte';
	import { ideasTitle, wasProjectLabel } from './ideaWords';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { ideas, emptyMessage, onChoose }: { ideas: Idea[]; emptyMessage: string; onChoose: (kind: IdeaDialogKind, idea: Idea) => void } = $props();

	const columns: RecordsColumn<Idea>[] = [
		{ key: 'idea', label: 'Idea' },
		{ key: 'category', label: 'Category' },
		{ key: 'hadBy', label: 'Had by' },
		{ key: 'added', label: 'Added' },
		{ key: 'actions', label: '' }
	];
</script>

<RecordsTable label={ideasTitle} {columns} rows={ideas} keyOf={(idea) => idea.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(idea)}
		<RecordsCell label="Idea">
			<span class="flex flex-col gap-1">
				<span class="font-medium text-ink">{idea.summary}</span>
				{#if idea.details !== ''}<span class="text-xs text-ink-subtle">{detailsOpening(idea.details)}</span>{/if}
				{#if wasProject(idea)}<span><Badge label={wasProjectLabel} /></span>{/if}
			</span>
		</RecordsCell>
		<RecordsCell kind="status" label="Category"><Badge label={ideaCategoryLabels[idea.category]} /></RecordsCell>
		<RecordsCell label="Had by"><span class="whitespace-nowrap">{idea.hadByName}</span></RecordsCell>
		<RecordsCell label="Added"><span class="whitespace-nowrap">{formatBritishDate(idea.createdAt)}</span></RecordsCell>
		<RecordsCell kind="actions">
			<span class="inline-flex justify-end gap-2">
				<Button onclick={() => onChoose(ideaDialogKinds.change, idea)}>Edit</Button>
				<Button onclick={() => onChoose(ideaDialogKinds.promote, idea)}>Promote</Button>
				{#if !wasProject(idea)}<Button isDestructive onclick={() => onChoose(ideaDialogKinds.delete, idea)}>Delete</Button>{/if}
			</span>
		</RecordsCell>
	{/snippet}
</RecordsTable>
