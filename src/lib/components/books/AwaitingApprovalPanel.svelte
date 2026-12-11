<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { booksInvoicePathOf } from '$lib/data/books/page/booksPaths';
	import type { AwaitingApproval } from '$lib/data/books/approvals/awaitingApproval';
	import AwaitingApprovalList from './AwaitingApprovalList.svelte';

	let { awaiting, organisationId, canApprove }: { awaiting: AwaitingApproval; organisationId: string; canApprove: boolean } = $props();

	const invoiceList = $derived({
		heading: 'Draft invoices',
		emptyMessage: 'No draft invoice waits for approval.',
		idField: 'invoiceId',
		actions: { approve: '?/approveInvoice', sendBack: '?/sendInvoiceBack' },
		hrefOf: (invoiceId: string) => booksInvoicePathOf(organisationId, invoiceId)
	});
	const scheduleList = {
		heading: 'Billing schedules',
		emptyMessage: 'No billing schedule waits for approval. Once one is approved, the invoices it raises need no second approval.',
		idField: 'scheduleId',
		actions: { approve: '?/approveSchedule', sendBack: '?/sendScheduleBack' },
		hrefOf: () => null
	};
</script>

<DashboardPanel title="Waiting for approval">
	<div class="flex flex-col gap-6 p-6">
		<AwaitingApprovalList records={awaiting.invoices} listOf={invoiceList} {canApprove} />
		<AwaitingApprovalList records={awaiting.schedules} listOf={scheduleList} {canApprove} />
	</div>
</DashboardPanel>
