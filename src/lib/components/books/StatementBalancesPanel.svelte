<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { Reconciliation } from '$lib/data/books/statements/reconciliation';

	let { reconciliation }: { reconciliation: Reconciliation } = $props();

	const ageing = $derived(reconciliation.ageing);
	const figures = $derived([
		{ label: 'The statement says is owed', amount: reconciliation.statementBalance },
		{ label: 'The books say is owed', amount: reconciliation.booksOwed },
		{ label: 'Difference', amount: reconciliation.difference }
	]);
	const bands = $derived([
		{ label: 'Within 30 days', amount: ageing.current },
		{ label: '31 to 60 days', amount: ageing.over30 },
		{ label: '61 to 90 days', amount: ageing.over60 },
		{ label: 'Older than 90 days', amount: ageing.over90 }
	]);
</script>

<DashboardPanel title="Balances and how old the debt is">
	<dl class="grid grid-cols-1 gap-x-6 gap-y-2 p-6 sm:grid-cols-2">
		{#each [...figures, ...bands] as figure (figure.label)}
			<div class="flex justify-between gap-3">
				<dt class="text-sm text-ink-subtle">{figure.label}</dt>
				<dd class="font-semibold text-ink tabular-nums">{formatPoundsAndPence(figure.amount)}</dd>
			</div>
		{/each}
	</dl>
</DashboardPanel>
