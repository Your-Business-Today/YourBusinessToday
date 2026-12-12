<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import SignerLine from './SignerLine.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { dangerButtonClasses } from '$lib/components/site/formStyles';
	import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
	import { isSignersTurn, requestStandingOf, requestStandings, signerStandingOf } from '$lib/projectDocuments/signing/signingStanding';
	import { signedCopyWords } from '$lib/projectDocuments/signing/signatureEvidenceWords';
	import { requestStandingWords } from '$lib/projectDocuments/signing/signingStandingWords';
	import type { DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';

	let { request, ukToday }: { request: DocumentSigningRequest; ukToday: string } = $props();

	const tracker = new FormTracker({ doneNotice: 'Withdrawn' });
	const standing = $derived(requestStandingOf(request, ukToday));
	const copyWords = $derived(signedCopyWords(request));
	const isOpen = $derived(standing === requestStandings.open);
</script>

<li class="flex flex-col gap-1 py-3">
	<div class="flex items-center justify-between gap-2">
		<span class="text-sm font-semibold text-ink">{requestStandingWords[standing]} · version {request.versionNumber}</span>
		{#if isOpen}
			<form method="POST" action="?/withdrawSigning" use:enhance={tracker.submit()}>
				<input type="hidden" name="requestId" value={request.id} />
				<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Withdrawing…" class={dangerButtonClasses}>Withdraw</SubmitButton>
			</form>
		{/if}
	</div>
	<span class="text-xs text-ink-subtle">Sent {formatUkDateTime(request.sentAt)} · open until {formatBritishDate(request.expiresOn)}</span>
	{#if copyWords !== null}
		<span class="text-sm text-ink">{copyWords}</span>
	{/if}
	<FormErrorNote message={tracker.errorMessage} />
	<ul class="flex flex-col divide-y divide-line">
		{#each request.signers as signer (signer.id)}
			<SignerLine {signer} standing={signerStandingOf(request, signer, ukToday)} isTheirTurn={isSignersTurn(request, signer, ukToday)} />
		{/each}
	</ul>
</li>
