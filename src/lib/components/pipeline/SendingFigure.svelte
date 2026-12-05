<script lang="ts">
	let { label, figure, isGoing = false }: { label: string; figure: string; isGoing?: boolean } = $props();
</script>

<div class="flex flex-col">
	<dt class="text-xs text-chalk-subtle">{label}</dt>
	<dd class={['font-display text-xl font-semibold tabular-nums', isGoing ? 'text-go' : 'text-chalk']}>{figure}</dd>
</div>
