<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import InvoiceDateChangesTable from './InvoiceDateChangesTable.svelte';
	import InvoiceRedateForm from './InvoiceRedateForm.svelte';
	import type { InvoiceRedating } from '$lib/data/books/invoiceDateChange';

	let { redating, issueDate, redateMessage }: { redating: InvoiceRedating; issueDate: string; redateMessage: string | undefined } = $props();
</script>

<DashboardPanel title="History" count={redating.dateChanges.length}>
	{#if redating.canChangeDate || redateMessage !== undefined}
		<div class="flex flex-col gap-4 border-b border-hairline p-6">
			<FlashMessage message={redateMessage} />
			{#if redating.canChangeDate}
				<InvoiceRedateForm {issueDate} earliestNewDate={redating.earliestNewDate} />
			{/if}
		</div>
	{/if}
	<InvoiceDateChangesTable changes={redating.dateChanges} />
</DashboardPanel>
