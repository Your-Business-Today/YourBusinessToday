<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import ChevronIcon from '$lib/components/site/ChevronIcon.svelte';
	import { isCurrentGoal } from '$lib/data/goalHorizon';
	import type { Goal } from '$lib/server/goals/goalRecord';

	let {
		goal,
		projectId,
		taskCountLabel,
		isOpen,
		panelId,
		onToggle
	}: {
		goal: Goal | null;
		projectId: string;
		taskCountLabel: string;
		isOpen: boolean;
		panelId: string;
		onToggle: () => void;
	} = $props();

	const badgeClasses = $derived(describeBadgeClasses());
	const badgeLabel = $derived(describeBadge());
	const groupTitle = $derived(goal?.title ?? 'Unassigned tasks');
	const toggleLabel = $derived(isOpen ? 'Hide the tasks' : 'Show the tasks');

	function describeBadge(): string {
		if (goal === null) return 'No goal';
		if (isCurrentGoal(goal)) return 'Goal';
		return 'Long term';
	}

	function describeBadgeClasses(): string {
		if (goal === null) return 'border-line text-ink-subtle';
		if (isCurrentGoal(goal)) return 'border-positive bg-positive-ground text-positive';
		return 'border-line bg-page text-ink-subtle';
	}
</script>

<header
	class="flex items-center gap-2 border-line bg-page px-2 py-1.5"
	class:border-b={isOpen}
>
	<button
		type="button"
		onclick={onToggle}
		title={toggleLabel}
		aria-expanded={isOpen}
		aria-controls={panelId}
		class="flex min-w-0 flex-1 items-center gap-3 rounded-md px-2 py-1 text-left transition
			hover:bg-surface"
	>
		<span class="shrink-0 text-ink-faint">
			<ChevronIcon {isOpen} />
		</span>
		<span
			class={`shrink-0 rounded border px-2 py-0.5 font-display text-xs whitespace-nowrap
				${badgeClasses}`}
		>
			{badgeLabel}
		</span>
		<span class="truncate font-display text-sm font-medium">{groupTitle}</span>
		<span class="ml-auto shrink-0 font-display text-xs whitespace-nowrap text-ink-subtle">
			{taskCountLabel}
		</span>
	</button>
	{#if goal !== null}
		<a
			href={`/projects/${projectId}/goals/${goal.id}`}
			title="Open the goal"
			aria-label={`Open the goal ${goal.title}`}
			class="inline-flex items-center gap-1 shrink-0 rounded border border-line px-2.5 py-1 font-display text-xs
				text-ink-subtle transition hover:border-action hover:text-action"
		>
			<LineIcon kind="arrowRight" class="h-4 w-4 shrink-0" />
		</a>
	{/if}
</header>
