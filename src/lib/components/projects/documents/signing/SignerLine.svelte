<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { signatureEvidenceWords } from '$lib/projectDocuments/signing/signatureEvidenceWords';
	import { signerStandingWords } from '$lib/projectDocuments/signing/signingStandingWords';
	import { signerStandings, type SignerStanding } from '$lib/projectDocuments/signing/signingStanding';
	import type { DocumentSigner } from '$lib/projectDocuments/signing/documentSigning';

	let { signer, standing, isTheirTurn }: { signer: DocumentSigner; standing: SignerStanding; isTheirTurn: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Link sent' });
	const moment = $derived(signer.signedAt ?? signer.declinedAt ?? signer.openedAt ?? signer.invitedAt);
	const evidenceWords = $derived(signatureEvidenceWords(signer));
	const linkWord = $derived(standing === signerStandings.notSent ? 'Send link' : 'Remind');
</script>

<li class="flex flex-col gap-1 py-2">
	<div class="flex items-center justify-between gap-2">
		<span class="text-sm text-ink">{signer.position}. {signer.name} <span class="text-ink-subtle">{signer.email}</span></span>
		{#if isTheirTurn}
			<form method="POST" action="?/remindSigner" use:enhance={tracker.submit()}>
				<input type="hidden" name="requestId" value={signer.requestId} />
				<input type="hidden" name="signerId" value={signer.id} />
				<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Sending…" class={quietButtonClasses}>{linkWord}</SubmitButton>
			</form>
		{/if}
	</div>
	<span class="text-xs text-ink-muted">{signerStandingWords[standing]}{moment === null ? '' : ` · ${formatUkDateTime(moment)}`}</span>
	{#if evidenceWords !== null}
		<span class="text-xs text-ink-subtle">{evidenceWords}</span>
	{/if}
	{#if signer.declineReason !== null}
		<p class="border-l-4 border-negative pl-3 text-sm text-ink">{signer.declineReason}</p>
	{/if}
	<FormErrorNote message={tracker.errorMessage} />
</li>
