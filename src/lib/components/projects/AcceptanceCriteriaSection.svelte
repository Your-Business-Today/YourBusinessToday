<script lang="ts">
	import { enhance } from '$app/forms';
	import CriterionRow from './CriterionRow.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { panelButtonClasses, panelEmptyClasses, panelListClasses } from '$lib/components/workspace/workspaceStyles';
	import type { AcceptanceCriterion } from '$lib/server/projects/criterionRecord';
	import SmallCapsField from '$lib/components/site/SmallCapsField.svelte';

	let { criteria }: { criteria: AcceptanceCriterion[] } = $props();

	let isAddModalOpen = $state(false);

	const metCount = $derived(criteria.filter((criterion) => criterion.isMet).length);

	const tracker = new FormTracker({ doneNotice: 'Criterion added' });

	$effect(() => {
		if (!isAddModalOpen) tracker.reset();
	});
</script>

<DashboardPanel title="Acceptance criteria" count={criteria.length > 0 ? `${metCount}/${criteria.length}` : null}>
	{#snippet actions()}
		<button type="button" onclick={() => (isAddModalOpen = true)} class={panelButtonClasses}>
			＋ Criterion
		</button>
	{/snippet}
	{#if criteria.length === 0}
		<p class={panelEmptyClasses}>
			No acceptance criteria yet — add what must be true for this story to be done.
		</p>
	{:else}
		<ul class={panelListClasses}>
			{#each criteria as criterion (criterion.id)}
				<CriterionRow {criterion} />
			{/each}
		</ul>
	{/if}
</DashboardPanel>

<Modal title="Add acceptance criterion" bind:isOpen={isAddModalOpen}>
	<form
		method="POST"
		action="?/addCriterion"
		use:enhance={tracker.submit(() => (isAddModalOpen = false))}
		class="flex flex-col gap-4"
	>
		<SmallCapsField label="Criterion">
			<input
				name="description"
				required
				placeholder="What must be true for this story to be done"
				class="rounded-md border border-line bg-surface px-4 py-2.5 text-ink outline-none
					"
			/>
		</SmallCapsField>
		<FormErrorNote message={tracker.errorMessage} />
		<SubmitButton
			isSaving={tracker.isSaving} isSaved={tracker.isSaved}
			savingLabel="Adding…"
			class="self-end rounded bg-action px-6 py-2.5 font-display text-sm font-medium text-action-ink
				transition hover:brightness-110"
		>
			Add
		</SubmitButton>
	</form>
</Modal>
