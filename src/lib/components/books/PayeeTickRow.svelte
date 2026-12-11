<script lang="ts">
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { PayeeDue } from '$lib/data/books/payRuns/payRunDraft';

	let { due, ticked = $bindable() }: { due: PayeeDue; ticked: string[] } = $props();

	const billWords = $derived(due.bills.map((bill) => bill.reference || bill.description).join(', '));
</script>

<li class="py-3">
	<label class="flex items-start gap-3">
		<input type="checkbox" name="payee" value={due.payee} bind:group={ticked} class="mt-1" />
		<span class="flex flex-1 flex-col">
			<span class="font-semibold text-ink">{due.payee}: {formatPoundsAndPence(due.total)}</span>
			<span class="text-sm text-ink-subtle">{due.billCount} bill(s): {billWords}</span>
		</span>
	</label>
</li>
