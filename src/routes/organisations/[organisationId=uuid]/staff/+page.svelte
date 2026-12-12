<script lang="ts">
	import AbsenceSummaryPanel from '$lib/components/staff/AbsenceSummaryPanel.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import AddStaffPanel from '$lib/components/staff/AddStaffPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import LeaveSettingsPanel from '$lib/components/staff/LeaveSettingsPanel.svelte';
	import LeaveWaitingPanel from '$lib/components/staff/LeaveWaitingPanel.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import StaffRegisterTable from '$lib/components/staff/StaffRegisterTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { notADirectorNote, registerPanelTitle, staffIntroduction, staffTitle } from '$lib/components/staff/staffWords';
	import { calendarTitle } from '$lib/components/staff/absenceWords';
	import { payTitle } from '$lib/components/staff/payWords';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { StaffMember } from '$lib/data/staff/staffDetails';

	let { data, form } = $props();

	const { staffOrganisation: organisation, people, isDirector, logins, waiting, settings, absence, today } = $derived(data);
	const refusal = $derived(form?.refusal ?? '');
	const leaveRefusal = $derived(form?.leaveRefusal ?? '');
	const recordHref = (person: StaffMember) => `/organisations/${organisation.id}/staff/${person.id}`;
</script>

<svelte:head>
	<title>{staffTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title={staffTitle}>
	<p class="text-sm text-ink-subtle">{staffIntroduction(organisation.name)}</p>
	<div class="flex flex-wrap gap-2">
		<Button href={`/organisations/${organisation.id}/staff/calendar`}>{calendarTitle}</Button>
		{#if isDirector}
			<Button href={`/organisations/${organisation.id}/staff/pay`}>{payTitle}</Button>
		{/if}
	</div>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	{#if waiting.length > 0 || isDirector}
		<LeaveWaitingPanel {waiting} {today} {recordHref} refusal={leaveRefusal} />
	{/if}
	<DashboardPanel title={registerPanelTitle} count={people.length}>
		<StaffRegisterTable {people} {recordHref} />
	</DashboardPanel>
	{#if isDirector}
		<AddStaffPanel managers={people} {logins} {refusal} />
		<LeaveSettingsPanel {settings} refusal={leaveRefusal} />
		{#if absence !== null}
			<AbsenceSummaryPanel people={absence.people} {recordHref} />
		{/if}
	{:else}
		<p class="text-sm text-ink-subtle">{notADirectorNote}</p>
	{/if}
</div>
