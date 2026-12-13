<script lang="ts">
	import type { BreakdownRow, BreakdownRowKind } from '$lib/data/taxCalculator/breakdownRow';

	let { rows, label }: { rows: BreakdownRow[]; label: string } = $props();

	const rowClasses: Record<BreakdownRowKind, string> = {
		line: 'border-b border-line text-ink-muted',
		detail: 'text-xs text-ink-subtle',
		subtotal: 'border-b border-line font-medium text-ink',
		total: 'font-display text-lg font-medium text-ink'
	};
</script>

<table class="w-full text-sm" aria-label={label}>
	<tbody>
		{#each rows as row, rowIndex (rowIndex)}
			<tr class={rowClasses[row.kind]}>
				{#if row.amount === undefined}
					<td colspan="2" class="pb-2 pl-3">{row.label}</td>
				{:else}
					<th scope="row" class={`text-left [font-weight:inherit] ${row.kind === 'total' ? 'pt-4 pr-4' : 'py-3 pr-4'}`}>{row.label}</th>
					<td class={`text-right font-mono whitespace-nowrap ${row.kind === 'total' ? 'pt-4 text-positive' : 'py-3'}`}>{row.amount}</td>
				{/if}
			</tr>
		{/each}
	</tbody>
</table>
