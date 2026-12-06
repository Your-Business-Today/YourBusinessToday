<script lang="ts">
	import type { FrameStepMark } from './frameGroups';

	let { step }: { step: FrameStepMark } = $props();
</script>

{#if step.count !== null}
	<span class="ml-auto shrink-0 font-display text-xs text-ink-subtle tabular-nums">{step.count}</span>
{/if}
