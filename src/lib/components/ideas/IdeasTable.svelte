<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import IdeaRankButtons from './IdeaRankButtons.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { detailsOpening, wasProject, type Idea } from '$lib/data/ideas/idea';
	import { ideaCategoryLabels, type IdeaCategory } from '$lib/data/ideas/ideaRules';
	import { ideaDialogKinds, type IdeaDialogKind } from '$lib/client/ideaDialogs.svelte';
	import { ideasTitle, rankLabel, wasProjectLabel } from './ideaWords';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let {
		ideas,
		shownCategory,
		emptyMessage,
		onChoose
	}: { ideas: Idea[]; shownCategory: IdeaCategory | null; emptyMessage: string; onChoose: (kind: IdeaDialogKind, idea: Idea) => void } = $props();

	const rankOf = (idea: Idea) => ideas.indexOf(idea) + 1;

	const columns: RecordsColumn<Idea>[] = [
		{ key: 'rank', label: rankLabel },
		{ key: 'idea', label: 'Idea' },
		{ key: 'category', label: 'Category' },
		{ key: 'hadBy', label: 'Had by' },
		{ key: 'added', label: 'Added' },
		{ key: 'actions', label: '' }
	];
</script>

<RecordsTable label={ideasTitle} {columns} rows={ideas} keyOf={(idea) => idea.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(idea)}
		{@const rank = rankOf(idea)}
		<RecordsCell label={rankLabel}>
			<span class="inline-flex items-center gap-2">
				<span class="w-6 font-medium text-ink">{rank}</span>
				<IdeaRankButtons ideaId={idea.id} summary={idea.summary} {shownCategory} isFirst={rank === 1} isLast={rank === ideas.length} />
			</span>
		</RecordsCell>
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
