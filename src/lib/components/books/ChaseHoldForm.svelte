<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';
	import { chaseLimits } from '$lib/data/books/chases/chaseRules';

	let { standing }: { standing: InvoiceChaseStanding } = $props();

	const holding = new FormTracker();
	const { hold, invoiceId } = $derived(standing);
</script>

{#if hold === null}
	<form method="POST" action="?/holdInvoice" use:enhance={holding.submit()} class="flex flex-wrap items-center gap-2">
		<input type="hidden" name="invoiceId" value={invoiceId} />
		<input type="text" name="reason" required maxlength={chaseLimits.longestReason} placeholder="Why hold it?" aria-label="Reason to hold off chase" />
		<Button type="submit" isSaving={holding.isSaving} isSaved={holding.isSaved} savingLabel="Holding…">Hold</Button>
		<FormErrorNote message={holding.errorMessage} />
	</form>
{:else}
	<form method="POST" action="?/releaseHold" use:enhance={holding.submit()} class="flex flex-wrap items-center gap-2">
		<input type="hidden" name="invoiceId" value={invoiceId} />
		<span class="text-sm">Held: {hold.reason}</span>
		<Button type="submit" isSaving={holding.isSaving} isSaved={holding.isSaved} savingLabel="Releasing…">Release</Button>
		<FormErrorNote message={holding.errorMessage} />
	</form>
{/if}
