<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import type { FigureTone } from '$lib/components/workspace/recordsTableStyles';
	import type { ProfitColumn } from '$lib/legacyArchives/jbb/finance/profit/profitColumns';
	import type { ProfitFigures } from '$lib/legacyArchives/jbb/finance/profit/profitRow';

	let { column, figures, totalsMemo = null }: { column: ProfitColumn; figures: ProfitFigures; totalsMemo?: string | null } = $props();

	const cell = $derived(column.cellOf(figures, totalsMemo));
	const cellTones: Record<string, FigureTone> = { plain: 'plain', muted: 'plain', positive: 'positive', negative: 'negative' };
</script>

<RecordsCell kind="figure" label={column.label} tone={cellTones[cell.tone]}>
	<span class={['block', cell.tone === 'muted' && 'text-ink-subtle']}>{cell.text}</span>
	{#each cell.lines as line (line)}
		<span class="block text-xs font-normal whitespace-normal text-ink-subtle">{line}</span>
	{/each}
</RecordsCell>
