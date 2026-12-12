<script lang="ts">
	import RenewalForm from '$lib/components/deadlines/RenewalForm.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { registerTitle, renewEntryTitle } from '$lib/components/deadlines/renewalsRegisterWords';
	import { registerCrumbsFor } from '$lib/components/deadlines/registerCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { deadlinesOrganisation: organisation, entry, people, documents } = $derived(data);
</script>

<svelte:head>
	<title>{renewEntryTitle} {entry.title} — {registerTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={registerCrumbsFor(organisation)} title={`${renewEntryTitle} ${entry.title}`} />

<div class={workspaceBodyClasses}>
	<RenewalForm {entry} {people} {documents} refusal={form?.refusal ?? ''} />
</div>
