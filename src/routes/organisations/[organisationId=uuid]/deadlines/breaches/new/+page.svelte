<script lang="ts">
	import BreachForm from '$lib/components/deadlines/BreachForm.svelte';
	import BreachRuleNote from '$lib/components/deadlines/BreachRuleNote.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { breachLogCrumbsFor, breachLogTitle, recordBreachTitle } from '$lib/components/deadlines/breachLogWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { deadlinesOrganisation: organisation } = $derived(data);
</script>

<svelte:head>
	<title>{recordBreachTitle} — {breachLogTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={breachLogCrumbsFor(organisation)} title={recordBreachTitle}>
	<BreachRuleNote />
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<BreachForm refusal={form?.refusal ?? ''} typed={form?.typed ?? {}} />
</div>
