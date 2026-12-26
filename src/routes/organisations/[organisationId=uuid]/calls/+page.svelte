<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import CallGapsNote from '$lib/components/organisations/calls/CallGapsNote.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { callArchiveDays } from '$lib/data/phoneLines/archivedCall';
	import { callLogEnding } from '$lib/data/phoneLines/alerts/callFailures';
	import { callerMessagesHref, callFailuresHref, organisationHref, organisationPages, weeklyCallReviewHref } from '$lib/components/organisations/organisationPages';
	import { headerButtonClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Calls';
	const { organisation, calls, gaps, olderPageStart, isFirstPage } = $derived(data);
	const callsHref = $derived(organisationHref(organisation.id, organisationPages.calls));
	const columns = [
		{ key: 'startedAt', label: 'When' },
		{ key: 'lineCode', label: 'Line', isWideOnly: true },
		{ key: 'caller', label: 'Caller' },
		{ key: 'endedReason', label: 'How it ended', isWideOnly: true },
		{ key: 'summary', label: 'Summary' }
	];
	const emptyMessage = 'No call is kept for this company yet.';
</script>

<svelte:head>
	<title>{title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} {title}>
	{#snippet actions()}
		<a href={callerMessagesHref(organisation.id)} class={headerButtonClasses}>Messages</a>
		<a href={weeklyCallReviewHref(organisation.id)} class={headerButtonClasses}>Weekly review</a>
		<a href={callFailuresHref(organisation.id)} class={headerButtonClasses}>Failed calls</a>
		{#if !isFirstPage}
			<a href={callsHref} class={headerButtonClasses}>Latest calls</a>
		{/if}
		{#if olderPageStart !== null}
			<a href={`${callsHref}?before=${encodeURIComponent(olderPageStart)}`} class={headerButtonClasses}>Older calls</a>
		{/if}
	{/snippet}
	<p class="text-sm text-ink-subtle">
		Every call the voice agent took on {organisation.name}’s phone lines, kept for {callArchiveDays.kept} days: a receptionist’s as each ends, Ellie’s
		fetched each morning. Only the people on {organisation.name} see them, because a transcript is the caller’s personal data.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<CallGapsNote {gaps} />
	<DashboardPanel count={calls.length}>
		<RecordsTable
			label={title}
			{columns}
			rows={calls}
			keyOf={(call) => call.id}
			hrefOf={(call) => `${callsHref}/${call.id}`}
			{emptyMessage}
			isCardsOnPhone
		>
			{#snippet cells(call)}
				<RecordsCell label="When">{formatUkDateTime(call.startedAt)}</RecordsCell>
				<RecordsCell label="Line" isWideOnly>{call.lineCode}</RecordsCell>
				<RecordsCell label="Caller">{call.caller ?? 'Withheld'}</RecordsCell>
				<RecordsCell label="How it ended" isWideOnly>{callLogEnding(call.endedReason)}</RecordsCell>
				<RecordsCell label="Summary"><span class="line-clamp-2 min-w-0 wrap-anywhere">{call.summary}</span></RecordsCell>
			{/snippet}
		</RecordsTable>
	</DashboardPanel>
</div>
