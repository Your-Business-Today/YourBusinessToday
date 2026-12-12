<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { LoanBudgetPanel } from '$lib/data/books/page/loanBudgetRows';
	import LoanBudgetModal from './LoanBudgetModal.svelte';
	import LoanDrawModal from './LoanDrawModal.svelte';
	import BudgetLineModal from './BudgetLineModal.svelte';

	let { budget }: { budget: LoanBudgetPanel } = $props();

	let isChanging = $state(false);
	let isDrawing = $state(false);
	let isAddingLine = $state(false);
</script>

<div class="mb-3 flex flex-wrap gap-2">
	<Button onclick={() => (isAddingLine = true)}>Add a budget line</Button>
	<Button onclick={() => (isDrawing = true)}>Record a draw</Button>
	<Button onclick={() => (isChanging = true)}>Change the budget</Button>
</div>

<LoanBudgetModal budget={budget} bind:isOpen={isChanging} />
<LoanDrawModal loanBudgetId={budget.id} bind:isOpen={isDrawing} />
<BudgetLineModal loanBudgetId={budget.id} line={null} bind:isOpen={isAddingLine} />
