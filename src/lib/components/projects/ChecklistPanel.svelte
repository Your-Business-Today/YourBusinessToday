<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import AddChecklistItemForm from './AddChecklistItemForm.svelte';
	import ChecklistItemRow from './ChecklistItemRow.svelte';
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import RenameChecklistModal from './RenameChecklistModal.svelte';
	import type { TaskChecklist } from '$lib/server/projects/checklistRecord';

	let { checklist }: { checklist: TaskChecklist } = $props();

	let isRenameModalOpen = $state(false);
	let isDeleteModalOpen = $state(false);

	const items = $derived(checklist.items);
	const doneCount = $derived(items.filter((item) => item.isDone).length);
</script>

<div class="border-b border-line last:border-b-0">
	<div class="flex items-center justify-between gap-4 bg-page px-4 py-2">
		<div class="flex items-baseline gap-3">
			<h3 class="font-display text-sm font-medium">{checklist.title}</h3>
			{#if items.length > 0}
				<span class="font-display text-xs text-ink-subtle">
					{doneCount} of {items.length} done
				</span>
			{/if}
		</div>
		<div class="flex items-center gap-2">
			<button
				type="button"
				onclick={() => (isRenameModalOpen = true)}
				class="rounded border border-line px-3 py-1 font-display text-xs text-ink-subtle
					transition hover:border-line-strong hover:text-ink"
			>
				Rename
			</button>
			<button
				type="button"
				onclick={() => (isDeleteModalOpen = true)}
				aria-label={`Delete “${checklist.title}”`}
				class="inline-flex items-center gap-1 px-1 text-ink-faint transition hover:text-negative"
			>
				<LineIcon kind="close" class="h-4 w-4 shrink-0" />
			</button>
		</div>
	</div>
	{#if items.length > 0}
		<ul class="flex flex-col divide-y divide-line border-t border-line">
			{#each items as item (item.id)}
				<ChecklistItemRow {item} />
			{/each}
		</ul>
	{/if}
	<AddChecklistItemForm checklistId={checklist.id} />
</div>

<RenameChecklistModal {checklist} bind:isOpen={isRenameModalOpen} />

<DangerConfirmModal
	title="Delete list"
	description={`This permanently deletes “${checklist.title}” and everything on it. This cannot be undone.`}
	action="?/deleteChecklist"
	fields={{ checklistId: checklist.id }}
	submitLabel="Delete list"
	bind:isOpen={isDeleteModalOpen}
/>
