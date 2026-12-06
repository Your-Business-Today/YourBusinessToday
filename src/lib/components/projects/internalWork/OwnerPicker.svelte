<script lang="ts">
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import PersonInitials from '$lib/components/workspace/PersonInitials.svelte';
	import type { TeamPerson } from '$lib/data/teamPeople';

	let {
		taskId,
		ownerIds,
		people,
		isNamesShown = false
	}: { taskId: string; ownerIds: string[]; people: TeamPerson[]; isNamesShown?: boolean } = $props();

	let isOpen = $state(false);
	const owners = $derived(people.filter((person) => ownerIds.includes(person.id)));
	const ownerNames = $derived(owners.map((owner) => owner.name).join(', '));


	const tracker = new FormTracker({ doneNotice: 'Owners saved' });
</script>

<details bind:open={isOpen}>
	<summary
		aria-label={owners.length === 0 ? 'Choose who owns this' : `Owned by ${ownerNames}: change`}
		title={ownerNames}
		class="flex cursor-pointer list-none items-center -space-x-1.5 [&::-webkit-details-marker]:hidden"
	>
		{#if owners.length === 0}
			<span class="text-xs text-ink-subtle hover:text-ink">Add owner</span>
		{:else if isNamesShown}
			<span class="line-clamp-2 max-w-48 text-sm text-ink-muted hover:text-ink">{ownerNames}</span>
		{:else}
			{#each owners as owner (owner.id)}
				<PersonInitials name={owner.name} />
			{/each}
		{/if}
	</summary>
	<form method="POST" action="?/setAssignees" use:enhance={tracker.submit(() => (isOpen = false), { shouldKeepFields: true })} class="mt-2 flex flex-col gap-1.5">
		<input type="hidden" name="taskId" value={taskId} />
		{#each people as person (person.id)}
			<label class="flex items-center gap-2 text-sm text-ink-muted">
				<input type="checkbox" name="assigneeId" value={person.id} checked={ownerIds.includes(person.id)} />
				{person.name}
			</label>
		{/each}
		<FormErrorNote message={tracker.errorMessage} />
		<div><Button type="submit" look="primary" isSaving={tracker.isSaving}>Save owners</Button></div>
	</form>
</details>
