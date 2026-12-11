<script lang="ts">
	import CompanyDeadlinesPanel from '$lib/components/deadlines/CompanyDeadlinesPanel.svelte';
	import DueSoonPanel from '$lib/components/deadlines/DueSoonPanel.svelte';
	import TaxRegistrationsForm from '$lib/components/deadlines/TaxRegistrationsForm.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { deadlinesIntroduction, deadlinesTitle } from '$lib/components/deadlines/companyDeadlinesWords';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { deadlinesOrganisation: organisation, view, dueSoon } = $derived(data);
	const refusal = $derived(form?.refusal ?? '');
	const registrationsRefusal = $derived(form?.registrationsRefusal ?? '');
</script>

<svelte:head>
	<title>{deadlinesTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title={deadlinesTitle}>
	<p class="text-sm text-ink-subtle">{deadlinesIntroduction(organisation.name)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	<DueSoonPanel deadlines={dueSoon} />
	<CompanyDeadlinesPanel {view} {refusal} />
	<TaxRegistrationsForm registrations={view.registrations} refusal={registrationsRefusal} />
</div>
