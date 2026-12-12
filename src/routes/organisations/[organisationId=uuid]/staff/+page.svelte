<script lang="ts">
	import AddStaffPanel from '$lib/components/staff/AddStaffPanel.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import StaffRegisterTable from '$lib/components/staff/StaffRegisterTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { notADirectorNote, registerPanelTitle, staffIntroduction, staffTitle } from '$lib/components/staff/staffWords';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { StaffMember } from '$lib/data/staff/staffDetails';

	let { data, form } = $props();

	const { staffOrganisation: organisation, people, isDirector, logins } = $derived(data);
	const refusal = $derived(form?.refusal ?? '');
	const recordHref = (person: StaffMember) => `/organisations/${organisation.id}/staff/${person.id}`;
</script>

<svelte:head>
	<title>{staffTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title={staffTitle}>
	<p class="text-sm text-ink-subtle">{staffIntroduction(organisation.name)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title={registerPanelTitle} count={people.length}>
		<StaffRegisterTable {people} {recordHref} />
	</DashboardPanel>
	{#if isDirector}
		<AddStaffPanel managers={people} {logins} {refusal} />
	{:else}
		<p class="text-sm text-ink-subtle">{notADirectorNote}</p>
	{/if}
</div>
