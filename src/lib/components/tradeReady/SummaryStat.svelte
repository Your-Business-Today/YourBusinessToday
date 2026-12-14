<script lang="ts">
	let { figure, label }: { figure: string; label: string } = $props();
</script>

<p class="flex flex-col gap-1 rounded-md border border-line bg-surface p-3">
	<b class="font-display text-xl">{figure}</b>
	<span class="text-xs text-ink-subtle">{label}</span>
</p>
