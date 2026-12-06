<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { describeStagingStanding } from '$lib/data/stagedTasks';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let { task, branchAddress }: { task: ProjectTask; branchAddress: string | null } = $props();

	const linkClasses = 'truncate font-display text-sm text-positive hover:brightness-110';
	const standing = $derived(describeStagingStanding(task));
</script>

<div class="flex min-w-0 flex-col gap-1.5">
	{#if branchAddress === null}
		<code class="truncate font-display text-sm text-ink-muted"><LineIcon kind="branch" class="h-3.5 w-3.5 shrink-0" />{task.branchName}</code>
	{:else}
		<a href={branchAddress} target="_blank" rel="noopener" class={linkClasses}>
			<LineIcon kind="branch" class="h-3.5 w-3.5 shrink-0" />{task.branchName}<LineIcon kind="arrowUpRight" class="h-3.5 w-3.5 shrink-0" />
		</a>
	{/if}
	{#if task.pullRequestUrl !== ''}
		<a href={task.pullRequestUrl} target="_blank" rel="noopener" class={linkClasses}>
			Pull request<LineIcon kind="arrowUpRight" class="h-3.5 w-3.5 shrink-0" />
		</a>
	{/if}
	{#if standing !== ''}
		<p class="text-xs text-ink-subtle">{standing}</p>
	{/if}
</div>
