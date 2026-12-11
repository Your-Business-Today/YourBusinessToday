<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { ChaserDraft } from '$lib/data/books/chasers/chaserDraft';

	let { chaser, customerName = '' }: { chaser: ChaserDraft; customerName?: string } = $props();

	const sending = new FormTracker();
	const withdrawing = new FormTracker();
	const { id, sendTo, subject, body, nextChaseOn, invoiceNumbers } = $derived(chaser);
	const nextWords = $derived(nextChaseOn === null ? 'not set' : formatBritishDate(nextChaseOn));
</script>

<article class="flex flex-col gap-3 border-b border-line py-4 last:border-b-0">
	<p class="text-sm text-ink-subtle">
		{customerName === '' ? '' : `${customerName} · `}To {sendTo} · covers {invoiceNumbers.join(', ')} · chase again {nextWords}
	</p>
	<p class="font-semibold text-ink">{subject}</p>
	<p class="whitespace-pre-line text-sm text-ink">{body}</p>
	<div class="flex flex-wrap items-center gap-3">
		<form method="POST" action="?/sendChaser" use:enhance={sending.submit()}>
			<input type="hidden" name="draftId" value={id} />
			<Button type="submit" look="primary" isSaving={sending.isSaving} isSaved={sending.isSaved} savingLabel="Sending…">Send with their statement</Button>
		</form>
		<form method="POST" action="?/withdrawChaser" use:enhance={withdrawing.submit()}>
			<input type="hidden" name="draftId" value={id} />
			<Button type="submit" isSaving={withdrawing.isSaving} isSaved={withdrawing.isSaved} savingLabel="Withdrawing…">Withdraw</Button>
		</form>
	</div>
	<FormErrorNote message={sending.errorMessage ?? withdrawing.errorMessage} />
</article>
