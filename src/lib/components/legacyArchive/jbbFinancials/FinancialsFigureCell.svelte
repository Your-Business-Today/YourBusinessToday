<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import type { FinancialsColumn } from '$lib/legacyArchives/jbb/financials/financialsColumns';
	import type { LineFigures } from '$lib/legacyArchives/jbb/financials/lineFigures';

	let {
		column,
		figures,
		isTotal = false,
		isDashed = false
	}: { column: FinancialsColumn; figures: LineFigures; isTotal?: boolean; isDashed?: boolean } = $props();

	const tone = $derived(isDashed ? 'muted' : column.toneOf(figures, isTotal));
	const dash = '—';
	const cellTone = $derived(tone === 'muted' ? 'plain' : tone);
</script>

<RecordsCell kind="figure" label={column.label} tone={cellTone} isWideOnly={column.isWideOnly}>
	<span class={tone === 'muted' ? 'text-ink-subtle' : ''}>{isDashed ? dash : column.textOf(figures, isTotal)}</span>
</RecordsCell>
