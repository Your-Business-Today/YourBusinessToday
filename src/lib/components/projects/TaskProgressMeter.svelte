<script lang="ts">
	let { completionPercent }: { completionPercent: number } = $props();
</script>

<span title={`${completionPercent}% done`} class="flex items-center gap-1.5">
	<span class="h-1.5 w-16 overflow-hidden rounded-full bg-raised">
		<span class="block h-full rounded-full bg-positive" style={`width: ${completionPercent}%`}></span>
	</span>
	<span class="font-display text-xs tabular-nums text-ink-subtle">{completionPercent}% done</span>
</span>
