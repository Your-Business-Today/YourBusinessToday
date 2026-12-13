<script lang="ts">
	let { items }: { items: { label: string; value: string }[] } = $props();
</script>

<dl class="grid gap-x-6 gap-y-3 px-6 py-4 sm:grid-cols-2">
	{#each items as item (item.label)}
		<div class="flex flex-col gap-0.5">
			<dt class="text-sm font-semibold text-ink-subtle">{item.label}</dt>
			<dd class="text-sm whitespace-pre-line text-ink">{item.value}</dd>
		</div>
	{/each}
</dl>
