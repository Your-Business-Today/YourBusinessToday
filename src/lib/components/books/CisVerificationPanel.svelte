<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import BooksPressButton from './BooksPressButton.svelte';
	import VerifySubcontractorForm from './VerifySubcontractorForm.svelte';
	import { cisVerificationWordsOf } from '$lib/data/books/cis/govTalk/cisVerification';
	import type { CisRegistration } from '$lib/data/books/cis/cisRegistration';
	import type { CisVerificationOnPage } from '$lib/server/books/cis/cisVerificationOnPage';

	let { standing, registration }: { standing: CisVerificationOnPage; registration: CisRegistration | null } = $props();

	const { verification, isWaitingForHmrc, canVerifyWithHmrc, transactionEngineNotSetUp } = $derived(standing);
</script>

<DashboardPanel title="Verify with HMRC">
	<p class="px-6 pt-6 text-sm text-ink-subtle">{transactionEngineNotSetUp ?? cisVerificationWordsOf(verification)}</p>
	{#if isWaitingForHmrc}
		<div class="p-6">
			<BooksPressButton action="?/checkSubcontractorVerificationWithHmrc" savingLabel="Asking…" look="primary">Ask HMRC for its answer</BooksPressButton>
		</div>
	{/if}
	{#if canVerifyWithHmrc}
		<VerifySubcontractorForm uniqueTaxpayerReference={registration?.uniqueTaxpayerReference ?? ''} />
	{/if}
</DashboardPanel>
