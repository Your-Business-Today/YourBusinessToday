<script lang="ts">
	let { label, class: extraClasses = '' }: { label: string; class?: string } = $props();
</script>

<p class="px-3 pb-1 font-display text-xs text-ink-faint {extraClasses}">
	{label}
</p>
