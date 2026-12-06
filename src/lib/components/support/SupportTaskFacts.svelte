<script lang="ts">
	import ProseText from '$lib/components/site/ProseText.svelte';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let { task, raisedByName }: { task: ProjectTask; raisedByName: string } = $props();
</script>

<div class="flex flex-col gap-3">
	<p class="text-sm text-ink-muted">
		Support task raised by <span class="font-display text-ink">{raisedByName}</span>
	</p>
	{#if task.resolution !== ''}
		<div class="rounded-md border border-positive bg-positive-ground px-5 py-3">
			<span class="font-display text-xs text-positive">Resolution</span>
			<ProseText text={task.resolution} class="mt-1 text-sm text-ink" />
		</div>
	{/if}
</div>
