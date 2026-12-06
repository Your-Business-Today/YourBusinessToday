<script lang="ts">
	import type { ClientProject } from '$lib/server/clients/getProjectsForClient';

	let { projects }: { projects: ClientProject[] } = $props();
</script>

<ul class="divide-y divide-line rounded-md border border-line">
	{#each projects as project (project.id)}
		<li class="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
			<div class="min-w-0">
				<a href={`/projects/${project.id}`} class="font-display hover:text-negative">{project.name}</a>
				<p class="truncate text-xs text-ink-subtle">
					{project.repositoryUrl === '' ? 'No repository recorded' : project.repositoryUrl}
				</p>
			</div>
			{#if project.awaitingAnswerCount > 0}
				<span class="text-xs text-negative">{project.awaitingAnswerCount} awaiting an answer</span>
			{/if}
		</li>
	{/each}
</ul>
