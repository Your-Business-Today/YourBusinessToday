<script lang="ts">
	import DocumentBadges from './DocumentBadges.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { RevisionApproval } from '$lib/legacyArchives/jbb/documents/documentWords';
	import { revisionPipelineBadgesOf, revisionStatusBadgesOf } from '$lib/legacyArchives/jbb/documents/documentBadges';
	import type { ArchivedRevision } from '$lib/legacyArchives/jbb/documents/archivedRevision';

	let { revision }: { revision: ArchivedRevision } = $props();

	const isApprovedBySomeone = $derived(revision.approvalStatus === RevisionApproval.approved && revision.approvedBy !== '');
</script>

<li class="flex flex-col gap-1 px-6 py-3 text-sm">
	<p class="flex flex-wrap items-center gap-2 font-medium text-ink">
		{revision.revisionText}
		<DocumentBadges badges={revisionStatusBadgesOf(revision)} />
	</p>
	<p class="text-xs text-ink-subtle">
		{#if revision.href === null}
			<span>{revision.fileName}</span>
		{:else}
			<a href={revision.href} target="_blank" rel="noopener" class="text-ink hover:text-negative">{revision.fileName}</a>
		{/if}
		<span> · {revision.sizeText}</span>
		{#if revision.issuedBy !== ''}<span> · from {revision.issuedBy}</span>{/if}
	</p>
	<p class="text-xs text-ink-subtle">
		Received {keptDateOf(revision.receivedAt)} · {revision.viewCount} views
		{#if isApprovedBySomeone}<span> · approved by {revision.approvedBy}</span>{/if}
	</p>
	<DocumentBadges badges={revisionPipelineBadgesOf(revision)} />
</li>
