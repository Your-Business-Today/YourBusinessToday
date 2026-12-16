<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import DocumentFile from './DocumentFile.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { statusLabelOf, statusToneOf } from '$lib/legacyArchives/jbb/compliance/complianceStanding';
	import type { FirmDocument } from '$lib/legacyArchives/jbb/directory/firmDocuments';

	let { documents }: { documents: FirmDocument[] } = $props();
</script>

<ul class="divide-y divide-line">
	{#each documents as document (document.documentId)}
		<li class="flex items-start justify-between gap-3 px-6 py-4 text-sm">
			<div class="flex flex-col gap-1">
				<p class="font-medium text-ink">
					{document.kind}
					{#if document.version > 1}<span class="ml-1 text-xs font-normal text-ink-subtle">v{document.version}</span>{/if}
				</p>
				<p class="text-xs text-ink-subtle"><DocumentFile {document} /> · uploaded {keptDateOf(document.uploadedOn)}</p>
				{#if document.expiresOn !== ''}<p class="text-xs text-ink-subtle">Expires {keptDateOf(document.expiresOn)}</p>{/if}
				{#if document.publicLiabilityCover !== ''}
					<p class={['text-xs', document.isBelowPublicLiability ? 'text-caution' : 'text-ink-subtle']}>
						Public liability cover {document.publicLiabilityCover}{document.isBelowPublicLiability ? ' · below the £5m required on big jobs' : ''}
					</p>
				{/if}
			</div>
			<Badge label={statusLabelOf(document.status)} tone={statusToneOf(document.status)} />
		</li>
	{/each}
</ul>
