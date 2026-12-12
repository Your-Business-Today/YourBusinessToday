<script lang="ts">
	import RenewalEntryForm from '$lib/components/deadlines/RenewalEntryForm.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { changeEntryTitle, registerTitle } from '$lib/components/deadlines/renewalsRegisterWords';
	import { registerCrumbsFor, typedValuesOf } from '$lib/components/deadlines/registerCrumbs';
	import { valuesOfEntry } from '$lib/components/deadlines/renewalEntryValues';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { deadlinesOrganisation: organisation, entry, people, documents } = $derived(data);
	const values = $derived(typedValuesOf(form?.values, valuesOfEntry(entry)));
</script>

<svelte:head>
	<title>{entry.title} — {registerTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={registerCrumbsFor(organisation)} title={changeEntryTitle} />

<div class={workspaceBodyClasses}>
	<RenewalEntryForm title={entry.title} action="?/change" {people} {documents} {values} refusal={form?.refusal ?? ''} />
</div>
