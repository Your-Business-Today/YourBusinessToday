<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import BooksPressButton from './BooksPressButton.svelte';
	import SendCisReturnForm from './SendCisReturnForm.svelte';
	import { cisSubmissionWordsOf, type CisReturnSubmission } from '$lib/data/books/cis/govTalk/cisReturnSubmission';

	type HmrcStanding = {
		submission: CisReturnSubmission | null;
		canSendToHmrc: boolean;
		isWaitingForHmrc: boolean;
		notSetUp: string | null;
		isNil: boolean;
	};
	let { submission, canSendToHmrc, isWaitingForHmrc, notSetUp, isNil }: HmrcStanding = $props();
</script>

<DashboardPanel title="HMRC">
	<p class="px-6 pt-6 text-sm text-ink-subtle">{notSetUp ?? cisSubmissionWordsOf(submission)}</p>
	{#if isWaitingForHmrc}
		<div class="p-6">
			<BooksPressButton action="?/checkCisReturnWithHmrc" savingLabel="Asking…" look="primary">Ask HMRC for its answer</BooksPressButton>
		</div>
	{/if}
	{#if canSendToHmrc}
		<SendCisReturnForm {isNil} />
	{/if}
</DashboardPanel>
