<script lang="ts">
	import type { TaskAssignee } from './taskRowActions';

	let { assignees }: { assignees: TaskAssignee[] } = $props();

	const viewerPillClasses = 'border-positive bg-positive-ground text-positive';
	const otherPillClasses = 'border-line text-ink-subtle';
</script>

{#each assignees as assignee (assignee.id)}
	<span
		title={`Assigned to ${assignee.name}`}
		class={`rounded border px-2 py-0.5 font-display text-xs whitespace-nowrap ${
			assignee.isViewer ? viewerPillClasses : otherPillClasses
		}`}
	>
		{assignee.isViewer ? 'You' : assignee.name}
	</span>
{/each}
