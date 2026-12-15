<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LineTone } from '$lib/legacyArchives/jbb/finance/cashflow/statementLines';

	let {
		label,
		figure,
		explanation = '',
		notes = [],
		tone = 'plain',
		isTotal = false,
		isHeadline = false,
		children
	}: {
		label: string;
		figure: string;
		explanation?: string;
		notes?: string[];
		tone?: LineTone;
		isTotal?: boolean;
		isHeadline?: boolean;
		children?: Snippet;
	} = $props();

	const toneClasses: Record<LineTone, string> = { plain: 'text-ink', positive: 'text-positive', negative: 'text-negative' };
	const figureSize = $derived.by(() => {
		if (isTotal) return 'text-xl font-semibold';
		if (isHeadline) return 'text-lg';
		return 'text-sm';
	});
</script>

<div class={['flex items-baseline justify-between gap-4 px-4 py-3', isTotal ? 'border-t-2 border-line-strong' : 'border-t border-line']}>
	<div class="min-w-0" title={explanation}>
		<p class={['text-sm text-ink', (isTotal || isHeadline) && 'font-semibold']}>{label}</p>
		{#each notes as note (note)}
			<p class="text-xs text-ink-subtle">{note}</p>
		{/each}
		{@render children?.()}
	</div>
	<p class={['shrink-0 font-mono tabular-nums', toneClasses[tone], figureSize]}>
		{figure}
	</p>
</div>
