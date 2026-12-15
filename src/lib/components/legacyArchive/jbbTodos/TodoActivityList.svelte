<script lang="ts">
	import { keptMomentOf, type ArchivedTodoActivity } from '$lib/legacyArchives/jbb/todos/todoDetail';

	let { activity }: { activity: ArchivedTodoActivity[] } = $props();
</script>

{#if activity.length === 0}
	<p class="px-6 py-4 text-sm text-ink-subtle">Nothing on this to-do's timeline.</p>
{:else}
	<ol class="divide-y divide-line">
		{#each activity as line (line.activityId)}
			<li class="flex flex-col gap-0.5 px-6 py-3 text-sm">
				<span class="font-semibold text-ink">{line.kindName}</span>
				<span class="whitespace-pre-line text-ink">{line.summary}</span>
				<span class="text-ink-subtle">{line.actor} · {keptMomentOf(line.occurredAt)}</span>
			</li>
		{/each}
	</ol>
{/if}
