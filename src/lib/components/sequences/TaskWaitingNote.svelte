<script lang="ts">
	import TaskReferenceLink from '$lib/components/projects/TaskReferenceLink.svelte';
	import { taskStatusLabelFor } from '$lib/data/taskKind';
	import { waitingNoteSentence } from './waitingNoteSentence';
	import { boardTabOfReference } from '$lib/data/boardTab';
	import type { TaskSequence } from '$lib/data/taskSequence';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let {
		task,
		sequence,
		waitedForAssigneeNames
	}: {
		task: ProjectTask;
		sequence: TaskSequence<ProjectTask> | null;
		waitedForAssigneeNames: string[];
	} = $props();

	const note = $derived(waitingNoteSentence(task, sequence, waitedForAssigneeNames));
	const waitedFor = $derived(sequence?.waitingFor ?? null);
	const toneClasses = $derived(
		waitedFor === null
			? 'border-positive bg-positive-ground text-positive'
			: 'border-negative bg-negative-ground text-negative'
	);
</script>

{#if note !== null && sequence !== null}
	<div class={`flex flex-col gap-1 rounded-md border px-4 py-3 text-sm ${toneClasses}`}>
		<p class="font-display">{note.headline}</p>
		{#if waitedFor !== null}
			<TaskReferenceLink
				reference={{ projectId: waitedFor.projectId, taskId: waitedFor.id, tab: boardTabOfReference(waitedFor) }}
				class="truncate text-ink-muted underline underline-offset-4 transition hover:text-ink"
			>
				{waitedFor.title} — {taskStatusLabelFor(waitedFor.kind, waitedFor.status)}{note.withWhom}
			</TaskReferenceLink>
		{/if}
	</div>
{/if}
