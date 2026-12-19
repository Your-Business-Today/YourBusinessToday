<script lang="ts">
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import HeaderFacts from '$lib/components/workspace/HeaderFacts.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import EmailAttachmentsList from '$lib/components/organisations/inbox/EmailAttachmentsList.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { subjectShown } from '$lib/data/companyMail/companyInbox';
	import { organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
	import { headerDangerButtonClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	let isDeleteModalOpen = $state(false);
	const { organisation, email } = $derived(data);
	const title = $derived(subjectShown(email.subject));
	const attachments = $derived(email.attachments);
	const inboxCrumb = $derived({ label: 'Inbox', href: organisationHref(organisation.id, organisationPages.inbox) });
	const facts = $derived([
		{ label: formatUkDateTime(email.receivedAt) },
		{ label: `From ${email.fromEmail}` },
		{ label: `To ${email.toEmails.join(', ')}` }
	]);
</script>

<svelte:head>
	<title>{title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[inboxCrumb]} {title}>
	{#snippet actions()}
		<button type="button" class={headerDangerButtonClasses} onclick={() => (isDeleteModalOpen = true)}>Delete email</button>
	{/snippet}
	<HeaderFacts {facts} />
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title="Email" isPadded>
		<pre class="font-sans text-sm whitespace-pre-wrap wrap-anywhere text-ink">{email.textBody === '' ? 'This email has no words, only what it carried.' : email.textBody}</pre>
	</DashboardPanel>
	<DashboardPanel title="Files" count={attachments.length}>
		<EmailAttachmentsList organisationId={organisation.id} {attachments} />
	</DashboardPanel>
</div>

<DangerConfirmModal
	title="Delete email"
	description={`Delete “${title}” from ${email.fromEmail}, and the files it carried? It cannot be brought back.`}
	action="?/deleteEmail"
	fields={{}}
	submitLabel="Delete email"
	bind:isOpen={isDeleteModalOpen}
/>
