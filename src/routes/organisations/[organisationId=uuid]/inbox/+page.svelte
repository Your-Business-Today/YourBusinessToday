<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { filesCarried, subjectShown } from '$lib/data/companyMail/companyInbox';
	import { companyEmailHref, organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
	import { headerButtonClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Inbox';
	const { organisation, emails, mailHandle, olderPageStart, isFirstPage } = $derived(data);
	const inboxHref = $derived(organisationHref(organisation.id, organisationPages.inbox));
	const mailboxesHref = $derived(organisationHref(organisation.id, organisationPages.mailboxes));
	const columns = [
		{ key: 'receivedAt', label: 'Received' },
		{ key: 'fromEmail', label: 'From' },
		{ key: 'subject', label: 'Subject' },
		{ key: 'attachmentCount', label: 'Files', isWideOnly: true }
	];
	const emptyMessage = $derived(
		mailHandle === null ? `${organisation.name} has no email address yet: choose a handle on the Mailboxes page.` : 'No mail has arrived yet.'
	);
</script>

<svelte:head>
	<title>{title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} {title}>
	{#snippet actions()}
		<a href={mailboxesHref} class={headerButtonClasses}>Mailboxes</a>
		{#if !isFirstPage}
			<a href={inboxHref} class={headerButtonClasses}>Latest mail</a>
		{/if}
		{#if olderPageStart !== null}
			<a href={`${inboxHref}?before=${encodeURIComponent(olderPageStart)}`} class={headerButtonClasses}>Older mail</a>
		{/if}
	{/snippet}
	<p class="text-sm text-ink-subtle">
		{#if mailHandle === null}
			Mail sent to {organisation.name}’s own address arrives here once it has one.
		{:else}
			Mail sent to {mailHandle.address}, newest first, with the files it carried. It stays until someone on {organisation.name} deletes it, and its
			Claude triages it as it triages any mailbox.
		{/if}
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel count={emails.length}>
		<RecordsTable
			label={title}
			{columns}
			rows={emails}
			keyOf={(email) => email.id}
			hrefOf={(email) => companyEmailHref(organisation.id, email.id)}
			{emptyMessage}
			isCardsOnPhone
		>
			{#snippet cells(email)}
				<RecordsCell label="Received">{formatUkDateTime(email.receivedAt)}</RecordsCell>
				<RecordsCell label="From"><span class="min-w-0 wrap-anywhere">{email.fromEmail}</span></RecordsCell>
				<RecordsCell label="Subject"><span class="line-clamp-2 min-w-0 wrap-anywhere">{subjectShown(email.subject)}</span></RecordsCell>
				<RecordsCell label="Files" isWideOnly>{filesCarried(email.attachmentCount)}</RecordsCell>
			{/snippet}
		</RecordsTable>
	</DashboardPanel>
</div>
