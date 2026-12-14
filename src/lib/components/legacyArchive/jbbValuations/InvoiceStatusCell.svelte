<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { ArchivedValuationInvoice } from '$lib/legacyArchives/jbb/valuations/archivedValuationInvoice';

	let { invoice }: { invoice: ArchivedValuationInvoice } = $props();
</script>

<Badge label={invoice.statusName} tone={invoice.statusTone} />
{#if invoice.xeroNumber !== ''}<span class="block text-xs text-ink-subtle">Xero {invoice.xeroNumber}</span>{/if}
{#if invoice.isRejected && invoice.rejectionReason !== ''}
	<span class="block text-xs text-ink-subtle">{invoice.rejectionReason}</span>
{/if}
