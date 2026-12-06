<script lang="ts">
	import { goalStatusLabels, type GoalStatus } from '$lib/data/goalStatus';

	let { status }: { status: GoalStatus } = $props();

	const pillStyles: Record<GoalStatus, string> = {
		open: 'border-line text-ink-muted',
		met: 'border-positive text-positive',
		dropped: 'border-line text-ink-faint line-through'
	};
</script>

<span class={`shrink-0 rounded border px-2 py-0.5 font-display text-xs ${pillStyles[status]}`}>
	{goalStatusLabels[status]}
</span>
