<script lang="ts">
	import type { ArchivedTodoTask } from '$lib/legacyArchives/jbb/todos/todoDetail';

	let { tasks }: { tasks: ArchivedTodoTask[] } = $props();
</script>

{#if tasks.length === 0}
	<p class="px-6 py-4 text-sm text-ink-subtle">No checklist on this to-do.</p>
{:else}
	<ul class="divide-y divide-line">
		{#each tasks as task (task.taskId)}
			<li class="flex flex-wrap items-baseline justify-between gap-2 px-6 py-3 text-sm">
				<span class={task.isDone ? 'text-ink-subtle line-through' : 'text-ink'}>{task.isDone ? '☑' : '☐'} {task.title}</span>
				{#if task.isDone}<span class="text-ink-subtle">Done {task.doneText}</span>{/if}
			</li>
		{/each}
	</ul>
{/if}
