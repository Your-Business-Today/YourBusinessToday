<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { portalContractDocumentPath } from '$lib/portal/portalPaths';
	import type { ContractPackDocument } from '$lib/data/contractPack';

	let { documents }: { documents: ContractPackDocument[] } = $props();

	function standingOf({ signature }: ContractPackDocument): string {
		if (signature === null) return 'To read and sign';
		return `Signed by ${signature.signerName} on ${formatBritishDate(signature.signedOn)}`;
	}
</script>

<ol class="flex flex-col gap-3">
	{#each documents as document (document.documentId)}
		<li class="flex flex-wrap items-baseline justify-between gap-2 text-sm">
			<a href={portalContractDocumentPath(document.documentId)} class="text-ink underline hover:text-negative">{document.title}</a>
			<span class="text-ink-subtle">{standingOf(document)}</span>
		</li>
	{:else}
		<li><EmptyState message="No documents to sign yet." /></li>
	{/each}
</ol>
