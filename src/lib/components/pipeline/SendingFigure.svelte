<script lang="ts">
	let { label, figure, isGoing = false }: { label: string; figure: string; isGoing?: boolean } = $props();
</script>

<div class="flex items-baseline gap-1.5">
	<dt class="text-xs text-ink-subtle">{label}</dt>
	<dd class={['font-display text-sm font-semibold tabular-nums', isGoing ? 'text-positive' : 'text-ink']}>{figure}</dd>
</div>
