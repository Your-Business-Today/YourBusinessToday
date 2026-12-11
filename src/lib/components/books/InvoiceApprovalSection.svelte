<script lang="ts">
	import { approvalStates, type ApprovalStanding } from '$lib/data/books/approvals/approvalStanding';
	import { describeApprovalStanding } from '$lib/data/books/approvals/describeApprovalStanding';
	import ApprovalDecisionForms from './ApprovalDecisionForms.svelte';

	let { standing, canApprove }: { standing: ApprovalStanding; canApprove: boolean } = $props();

	const isAwaiting = $derived(standing.state === approvalStates.awaiting);
	const decisionActions = { approve: '?/approveInvoice', sendBack: '?/sendInvoiceBack' };
</script>

<h3 class="font-display text-base font-bold text-ink">Approval</h3>
<p class="text-sm text-ink-subtle">{describeApprovalStanding(standing)}</p>
{#if isAwaiting && canApprove}
	<ApprovalDecisionForms actions={decisionActions} fields={{}} />
{/if}
