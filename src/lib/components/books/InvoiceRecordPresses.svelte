<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import type { InvoicePresses } from '$lib/data/books/presses/invoicePresses';

	let { presses, printedNumber, changeHref }: { presses: InvoicePresses; printedNumber: string; changeHref: string } = $props();

	let isDeleting = $state(false);
	const deleteWarning = 'A record of it and its lines is kept, so one deleted by mistake can be put back. A void one keeps its journals in the ledger.';
</script>

<div class="flex flex-wrap gap-2">
	{#if presses.canChange}
		<Button href={changeHref}>Change the draft</Button>
	{/if}
	{#if presses.canDelete}
		<Button isDestructive onclick={() => (isDeleting = true)}>Delete it</Button>
	{/if}
</div>

<DangerConfirmModal
	bind:isOpen={isDeleting}
	title={`Delete invoice ${printedNumber}?`}
	description={deleteWarning}
	action="?/deleteInvoice"
	fields={{}}
	submitLabel="Delete it"
	savingLabel="Deleting…"
/>
