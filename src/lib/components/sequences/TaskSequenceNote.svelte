<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import TaskReferenceLink from '$lib/components/projects/TaskReferenceLink.svelte';
	import { boardTabOfReference } from '$lib/data/boardTab';
	import type { SequenceStanding } from '$lib/data/taskSequenceStanding';

	let { standing, projectId }: { standing: SequenceStanding; projectId: string } = $props();

	const reference = $derived({
		projectId,
		taskId: standing.waitedForId,
		tab: boardTabOfReference({ department: standing.waitedForDepartment, title: standing.waitedForTitle })
	});

	const noteClasses = $derived(
		standing.isWaiting
			? 'border-negative bg-negative-ground text-negative hover:border-negative hover:bg-negative-ground'
			: 'border-line text-ink-subtle hover:border-line-strong hover:text-ink'
	);
	const symbol = $derived(standing.isWaiting ? 'pause' : 'tick');
	const outcome = $derived(standing.isWaiting ? 'must be done first' : 'is done');
</script>

<TaskReferenceLink
	{reference}
	title={`“${standing.waitedForTitle}” ${outcome} — open it`}
	class={`inline-flex max-w-full items-center gap-1.5 rounded-md border px-2 py-1 font-display
		text-xs transition ${noteClasses}`}
>
	<LineIcon kind={symbol} class="h-3.5 w-3.5 shrink-0" />
	<span class="truncate">{standing.waitedForTitle}</span>
	<span class="shrink-0 opacity-70">· {outcome}</span>
</TaskReferenceLink>
