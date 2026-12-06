<script lang="ts">
	let {
		href,
		title,
		kindLabel,
		isAutocomplete
	}: { href: string; title: string; kindLabel: string; isAutocomplete: boolean } = $props();

	const stateClasses = $derived(isAutocomplete ? 'border-positive text-positive' : 'border-line text-ink-subtle');
</script>

<li class="flex items-center gap-3 px-4 py-2.5 text-sm">
	<span class="w-28 shrink-0 font-display text-xs text-ink-subtle">{kindLabel}</span>
	<a {href} class="min-w-0 flex-1 truncate font-display hover:text-action">{title}</a>
	<span class={`shrink-0 rounded border px-2 py-0.5 font-display text-xs ${stateClasses}`}>
		{isAutocomplete ? 'On' : 'Off'}
	</span>
</li>
