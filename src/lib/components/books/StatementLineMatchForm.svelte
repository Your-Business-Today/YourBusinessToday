<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { StatementLine } from '$lib/data/books/statements/supplierStatement';
	import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';

	let { line, bills }: { line: StatementLine; bills: SupplierBill[] } = $props();

	const matching = new FormTracker();
	const billWords = (bill: SupplierBill) => `${bill.reference || bill.description} · ${formatPoundsAndPence(bill.amount)}`;
</script>

<form method="POST" action="?/matchLine" use:enhance={matching.submit()} class="flex flex-wrap items-center gap-2">
	<input type="hidden" name="lineId" value={line.id} />
	<select name="expenseId" value={line.expenseId ?? ''} aria-label="Matched bill">
		<option value="">No bill</option>
		{#each bills as bill (bill.expenseId)}
			<option value={bill.expenseId}>{billWords(bill)}</option>
		{/each}
	</select>
	<Button type="submit" isSaving={matching.isSaving} isSaved={matching.isSaved} savingLabel="Matching…">Match</Button>
	<FormErrorNote message={matching.errorMessage} />
</form>
