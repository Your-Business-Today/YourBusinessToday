<script lang="ts">
	import ArchivedLabelledList from '$lib/components/legacyArchive/jbbProjects/ArchivedLabelledList.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RequestHeader from '$lib/components/legacyArchive/jbbRequests/RequestHeader.svelte';
	import RequestOfficialForm from '$lib/components/legacyArchive/jbbRequests/RequestOfficialForm.svelte';
	import RequestResponse from '$lib/components/legacyArchive/jbbRequests/RequestResponse.svelte';
	import RequestThread from '$lib/components/legacyArchive/jbbRequests/RequestThread.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { keptTextOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { requestFactsOf } from '$lib/legacyArchives/jbb/requests/requestFacts';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { record } = $derived(data);
	const { request } = $derived(record);
</script>

<svelte:head>
	<title>{request.reference} {request.title} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<RequestHeader {request} />
	<DashboardPanel title="Details">
		<ArchivedLabelledList items={requestFactsOf(request)} />
	</DashboardPanel>
	<DashboardPanel title="Detail">
		<p class="px-6 py-4 text-sm whitespace-pre-line text-ink">{keptTextOf(request.description)}</p>
	</DashboardPanel>
	<DashboardPanel title="Official form">
		<RequestOfficialForm {request} items={record.items} />
	</DashboardPanel>
	<RequestResponse {request} />
	<DashboardPanel title="Messages">
		<RequestThread messages={record.messages} attachments={record.attachments} />
	</DashboardPanel>
</div>
