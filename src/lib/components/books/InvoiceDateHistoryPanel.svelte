<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import InvoiceDateChangesTable from './InvoiceDateChangesTable.svelte';
	import InvoiceRedateForm from './InvoiceRedateForm.svelte';
	import type { InvoiceRedating } from '$lib/data/books/invoiceDateChange';

	let { redating, issueDate, redateMessage }: { redating: InvoiceRedating; issueDate: string; redateMessage: string | undefined } = $props();

	const { canChangeDate, earliestNewDate, dateChanges } = $derived(redating);
</script>

<DashboardPanel title="History" count={dateChanges.length}>
	{#if canChangeDate || redateMessage !== undefined}
		<div class="flex flex-col gap-4 border-b border-hairline p-6">
			<FlashMessage message={redateMessage} />
			{#if canChangeDate}
				<InvoiceRedateForm {issueDate} {earliestNewDate} />
			{/if}
		</div>
	{/if}
	<InvoiceDateChangesTable changes={dateChanges} />
</DashboardPanel>
