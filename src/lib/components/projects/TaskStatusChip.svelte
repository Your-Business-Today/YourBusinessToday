<script lang="ts">
	import { taskStatusLabelFor, type TaskKind } from '$lib/data/taskKind';
	import type { TaskStatus } from '$lib/data/taskStatus';

	let { status, kind }: { status: TaskStatus; kind: TaskKind } = $props();

	const statusStyles: Record<TaskStatus, string> = {
		backlog: 'border-line text-ink-subtle',
		in_progress: 'border-caution bg-caution-ground text-caution',
		on_hold: 'border-negative bg-negative-ground text-negative',
		done: 'border-positive bg-positive-ground text-positive'
	};
</script>

<span
	title="Status — change it from Actions"
	class={`rounded border px-2.5 py-1 font-display text-xs whitespace-nowrap ${statusStyles[status]}`}
>
	{taskStatusLabelFor(kind, status)}
</span>
