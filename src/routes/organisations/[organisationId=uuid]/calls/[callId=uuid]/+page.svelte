<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import HeaderFacts from '$lib/components/workspace/HeaderFacts.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import CallerMessagesTable from '$lib/components/organisations/calls/CallerMessagesTable.svelte';
	import CallDetailsList from '$lib/components/organisations/calls/CallDetailsList.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { callSeconds, endingWords } from '$lib/data/phoneLines/archivedCall';
	import { passOnWords } from '$lib/data/phoneLines/receptionist/passOn';
	import { organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { organisation, call, messages, passOn } = $derived(data);
	const title = $derived(`Call from ${call.caller ?? 'a withheld number'}`);
	const callsCrumb = $derived({ label: 'Calls', href: organisationHref(organisation.id, organisationPages.calls) });
	const seconds = $derived(callSeconds(call));
	const passOnFacts = $derived(passOn === null ? [] : [{ label: passOnWords(passOn) }]);
	const facts = $derived([
		{ label: formatUkDateTime(call.startedAt) },
		{ label: `Line ${call.lineCode}, ${call.lineName}` },
		{ label: seconds === null ? 'Length not known' : `${seconds} seconds` },
		{ label: `Ended: ${endingWords(call.endedReason)}` },
		...passOnFacts
	]);
</script>

<svelte:head>
	<title>{title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[callsCrumb]} {title}>
	<HeaderFacts {facts} />
	<p class="min-w-0 text-sm wrap-anywhere text-ink">{call.summary === '' ? 'The voice agent wrote no summary of this call.' : call.summary}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	{#if messages.length > 0}
		<DashboardPanel title="Messages" count={messages.length}>
			<CallerMessagesTable {messages} />
		</DashboardPanel>
	{/if}
	<DashboardPanel title="Call details" isPadded>
		<CallDetailsList details={call.details} />
	</DashboardPanel>
	<DashboardPanel title="Transcript" isPadded>
		<pre class="font-sans text-sm whitespace-pre-wrap wrap-anywhere text-ink">{call.transcript === '' ? 'No transcript was kept.' : call.transcript}</pre>
	</DashboardPanel>
</div>
