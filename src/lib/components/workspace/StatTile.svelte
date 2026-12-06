<script lang="ts">
	let {
		label,
		value,
		caption = '',
		tone = 'plain'
	}: { label: string; value: string; caption?: string; tone?: 'plain' | 'go' | 'attention' } =
		$props();

	const valueTones = { plain: 'text-ink', go: 'text-positive', attention: 'text-negative' };
</script>

<div class="flex min-w-0 flex-col gap-1 rounded-md border border-line bg-surface px-4 py-3">
	<span class="truncate text-sm font-semibold text-ink-subtle">{label}</span>
	<span class={`font-figures text-2xl font-medium tabular-nums ${valueTones[tone]}`}>{value}</span>
	{#if caption !== ''}
		<span class="truncate text-xs font-medium text-ink-subtle">{caption}</span>
	{/if}
</div>
