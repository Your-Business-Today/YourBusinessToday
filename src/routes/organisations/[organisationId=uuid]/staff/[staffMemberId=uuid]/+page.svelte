<script lang="ts">
	import AbsencePanel from '$lib/components/staff/AbsencePanel.svelte';
	import AllowancePanel from '$lib/components/staff/AllowancePanel.svelte';
	import HolidayPanel from '$lib/components/staff/HolidayPanel.svelte';
	import EditStaffPanel from '$lib/components/staff/EditStaffPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import HeaderFacts from '$lib/components/workspace/HeaderFacts.svelte';
	import StaffDocumentsPanel from '$lib/components/staff/StaffDocumentsPanel.svelte';
	import StaffHistoryTable from '$lib/components/staff/StaffHistoryTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { staffRecordFacts } from '$lib/components/staff/staffRecordFacts';
	import { staffTitle } from '$lib/components/staff/staffWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { StaffDocument } from '$lib/data/staff/staffDocument';

	let { data, form } = $props();

	const { staffOrganisation: organisation, member, documents, history, isDirector, logins, managers, everyone, leave, absence, today } = $derived(data);
	const refusal = $derived(form?.refusal ?? '');
	const leaveRefusal = $derived(form?.leaveRefusal ?? '');
	const registerHref = $derived(`/organisations/${organisation.id}/staff`);
	const crumbs = $derived([...organisationCrumbsFor(organisation), { label: staffTitle, href: registerHref }]);
	const documentHref = (document: StaffDocument) => `${registerHref}/${member.id}/documents/${document.id}`;
</script>

<svelte:head>
	<title>{member.fullName} — {staffTitle} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={member.fullName}>
	<HeaderFacts facts={staffRecordFacts(member, everyone)} />
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	<HolidayPanel {leave} {today} refusal={leaveRefusal} />
	<AbsencePanel {absence} refusal={leaveRefusal} />
	<StaffDocumentsPanel {documents} {documentHref} canAdd={isDirector} />
	{#if isDirector}
		<AllowancePanel balance={leave.balance} />
		<EditStaffPanel {member} {managers} {logins} {refusal} />
	{/if}
	<StaffHistoryTable {history} />
</div>
