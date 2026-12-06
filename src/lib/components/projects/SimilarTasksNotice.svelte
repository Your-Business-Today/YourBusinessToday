<script lang="ts">
	import { raiseAnywayFieldName, raiseAnywayFormValue, type SimilarTask } from '$lib/data/similarTasks';

	let { similarTasks, onCancel }: { similarTasks: SimilarTask[]; onCancel: () => void } = $props();
</script>

<section class="flex flex-col gap-3" aria-label="Similar open tasks">
	<ul class="flex flex-col gap-2 text-sm">
		{#each similarTasks as similarTask (similarTask.taskId)}
			<li>
				<a
					href={`/projects/${similarTask.projectId}/tasks/${similarTask.taskId}`}
					target="_blank"
					rel="noopener"
					class="text-ink underline-offset-2 hover:underline"
				>
					{similarTask.title}
				</a>
				<span class="text-ink-subtle">raised by {similarTask.raisedBy}</span>
			</li>
		{/each}
	</ul>
	<div class="flex justify-end gap-2">
		<button type="button" onclick={onCancel} class="px-4 py-2 text-sm text-ink-muted hover:text-ink">
			Cancel
		</button>
		<button
			type="submit"
			name={raiseAnywayFieldName}
			value={raiseAnywayFormValue}
			class="rounded border border-line-strong bg-surface px-5 py-2 text-sm font-medium text-caution transition hover:bg-raised"
		>
			Raise anyway
		</button>
	</div>
</section>
