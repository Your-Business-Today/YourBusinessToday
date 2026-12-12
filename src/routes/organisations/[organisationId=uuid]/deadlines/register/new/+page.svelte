<script lang="ts">
	import RenewalEntryForm from '$lib/components/deadlines/RenewalEntryForm.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { addEntryTitle, registerTitle } from '$lib/components/deadlines/renewalsRegisterWords';
	import { registerCrumbsFor, typedValuesOf } from '$lib/components/deadlines/registerCrumbs';
	import { emptyEntryValues } from '$lib/components/deadlines/renewalEntryValues';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { deadlinesOrganisation: organisation, people, documents } = $derived(data);
	const values = $derived(typedValuesOf(form?.values, emptyEntryValues));
</script>

<svelte:head>
	<title>{addEntryTitle} — {registerTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={registerCrumbsFor(organisation)} title={addEntryTitle} />

<div class={workspaceBodyClasses}>
	<RenewalEntryForm title={addEntryTitle} action="?/add" {people} {documents} {values} refusal={form?.refusal ?? ''} />
</div>
