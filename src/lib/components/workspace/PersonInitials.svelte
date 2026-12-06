<script lang="ts">
	import { initialsOf } from '$lib/data/initialsOf';

	let { name }: { name: string } = $props();
</script>

<span
	aria-hidden="true"
	class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-raised font-display
		text-xs font-semibold text-ink-muted uppercase ring-1 ring-line"
>
	{initialsOf(name)}
</span>
