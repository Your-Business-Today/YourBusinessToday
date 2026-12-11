<script lang="ts">
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';

	let { standings }: { standings: InvoiceChaseStanding[] } = $props();
</script>

<fieldset class="flex flex-col gap-2">
	<legend class="text-sm font-semibold text-ink">Invoices the chase covers</legend>
	{#each standings as standing (standing.invoiceId)}
		<label class="flex items-center gap-3">
			<input type="checkbox" name="invoiceId" value={standing.invoiceId} checked={standing.isDueToChase} />
			<span>{standing.printedNumber}: {formatPoundsAndPence(standing.owed)} owed</span>
		</label>
	{/each}
</fieldset>
