<script lang="ts">
	import DocumentReading from '$lib/components/projects/documents/DocumentReading.svelte';
	import FiledEmailsSection from '$lib/components/clients/emails/FiledEmailsSection.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';

	let { data } = $props();

	const { document, pageOwner, emails, tagging } = $derived(data);
	const noEmailsOnDocument = 'No email is tagged to this document yet. Tag one below, or ask your Claude to tag the emails that bear on it.';
</script>

<svelte:head>
	<title>{document.title} — {pageOwner.name} — Your Business Today</title>
</svelte:head>

<div class="print:hidden">
	<WorkspaceHeader crumbs={[]} title={document.title} />
</div>

<DocumentReading reading={data} />

<div class="{workspaceBodyClasses} print:hidden">
	<FiledEmailsSection {emails} {tagging} emptyMessage={noEmailsOnDocument} />
</div>
