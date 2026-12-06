<script lang="ts">
	import { isAwaitingAnswer, supportTaskKind, type TaskKind } from '$lib/data/taskKind';
	import type { TaskStatus } from '$lib/data/taskStatus';

	let { kind, status }: { kind: TaskKind; status: TaskStatus } = $props();

	const pillClasses = $derived(
		isAwaitingAnswer(kind, status)
			? 'border-negative text-negative'
			: 'border-caution text-caution'
	);
</script>

{#if kind === supportTaskKind}
	<span
		title={isAwaitingAnswer(kind, status) ? 'Support task awaiting an answer' : 'Support task'}
		class={`rounded border px-2 py-0.5 font-display text-xs ${pillClasses}`}
	>
		Support
	</span>
{/if}
