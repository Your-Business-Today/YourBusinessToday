<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import FirmContactsTable from './FirmContactsTable.svelte';
	import FirmDocumentsList from './FirmDocumentsList.svelte';
	import FirmSection from './FirmSection.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ReplacedDocumentsList from './ReplacedDocumentsList.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { FirmPage } from '$lib/server/legacyArchives/jbb/directory/firmPage';

	let { page }: { page: FirmPage } = $props();

	const { firm, documents, cisVerification } = $derived(page);
	const { current, replaced } = $derived(documents);
	const documentCountOf = (count: number) => `${count} ${count === 1 ? 'document' : 'documents'}`;
</script>

<svelte:head>
	<title>{firm.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={archiveHref('/directory')} class="text-sm text-ink-subtle hover:text-ink">← Subcontractors</a>
	<PageTitle size="compact">{firm.name}</PageTitle>
	{#if page.contactLine !== ''}<p class="text-sm text-ink-subtle">{page.contactLine}</p>{/if}
	<FirmSection title="Details" note="Printed on this company's purchase orders">
		<ArchivedLabelledList items={page.details} />
	</FirmSection>
	<FirmSection title="Trades">
		<p class="flex flex-wrap gap-1 px-6 py-4">
			{#each firm.trades as trade (trade)}<Badge label={trade} />{:else}<span class="text-sm text-ink-subtle italic">No trades given.</span>{/each}
		</p>
	</FirmSection>
	<FirmSection title="Other contacts">
		<p class="px-6 pt-1 text-xs text-ink-subtle">{page.primaryContactLine}</p>
		<FirmContactsTable contacts={page.contacts} />
	</FirmSection>
	<FirmSection title="CIS verification">
		{#if cisVerification.length > 0}<ArchivedLabelledList items={cisVerification} />{:else}<p class="px-6 py-4 text-sm text-ink-subtle">No CIS verification recorded.</p>{/if}
	</FirmSection>
	<FirmSection title="Compliance documents" note={documentCountOf(current.length)}>
		{#if current.length > 0}<FirmDocumentsList documents={current} />{:else}<p class="px-6 py-4 text-sm text-ink-subtle italic">No compliance documents on file.</p>{/if}
		{#if replaced.length > 0}<ReplacedDocumentsList documents={replaced} />{/if}
	</FirmSection>
</div>
