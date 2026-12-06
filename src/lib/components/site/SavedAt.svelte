<script lang="ts">
	import { ukClockAt } from '$lib/data/ukClock';

	let { savedAt }: { savedAt: Date | null } = $props();

	const clock = $derived(savedAt === null ? null : ukClockAt(savedAt));
</script>

{#if clock !== null}
	<span class="text-xs font-medium text-ink-subtle">Saved at {clock.time}</span>
{/if}
