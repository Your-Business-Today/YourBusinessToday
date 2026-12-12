<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { BudgetLineRow } from '$lib/data/books/page/loanBudgetRows';
	import BooksPressButton from './BooksPressButton.svelte';

	let { line, onChange, onRecordSpend }: { line: BudgetLineRow; onChange: (line: BudgetLineRow) => void; onRecordSpend: (line: BudgetLineRow) => void } =
		$props();

	const lineFields = $derived({ budgetLineId: line.id });
</script>

<div class="flex flex-wrap items-start gap-2">
	<Button onclick={() => onChange(line)}>Change</Button>
	{#if line.isApproved}
		<Button onclick={() => onRecordSpend(line)}>Record a spend</Button>
	{:else}
		<BooksPressButton action="?/approveBudgetLine" fields={lineFields} look="primary" savingLabel="Approving…">Approve, as a director</BooksPressButton>
	{/if}
</div>
