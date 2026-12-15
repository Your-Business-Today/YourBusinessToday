<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FinancialsTable from './FinancialsTable.svelte';
	import { costSideColumns, salesSideColumns } from '$lib/legacyArchives/jbb/financials/financialsColumns';
	import type { FinancialsLine } from '$lib/legacyArchives/jbb/financials/financialsLines';
	import type { LineFigures } from '$lib/legacyArchives/jbb/financials/lineFigures';

	let { lines, total }: { lines: FinancialsLine[]; total: LineFigures } = $props();

	let isEveryCentreShown = $state(false);

	const shownLines = $derived(lines.filter((line) => isEveryCentreShown || line.isInPlay));
	const hiddenCount = $derived(lines.filter((line) => !line.isInPlay).length);
</script>

{#if hiddenCount > 0}
	<label class="flex items-center gap-2 text-sm text-ink-subtle">
		<input type="checkbox" bind:checked={isEveryCentreShown} />
		Show every cost centre ({hiddenCount} with nothing in them)
	</label>
{/if}
<DashboardPanel title="Sales and commitments">
	<FinancialsTable label="Cost centre sales and commitments" figureColumns={salesSideColumns} lines={shownLines} {total} />
</DashboardPanel>
<DashboardPanel title="Forecast and profit">
	<FinancialsTable label="Cost centre forecast and profit" figureColumns={costSideColumns} lines={shownLines} {total} />
</DashboardPanel>
