<script lang="ts">
	import BreachCountdown from '$lib/components/deadlines/BreachCountdown.svelte';
	import BreachDecisionPanel from '$lib/components/deadlines/BreachDecisionPanel.svelte';
	import BreachRecordPanel from '$lib/components/deadlines/BreachRecordPanel.svelte';
	import BreachRuleNote from '$lib/components/deadlines/BreachRuleNote.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { breachLogCrumbsFor, breachLogTitle } from '$lib/components/deadlines/breachLogWords';
	import { formatUkDayAndTime } from '$lib/data/britishDate';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { deadlinesOrganisation: organisation, record } = $derived(data);
	const title = $derived(`Breach found ${formatUkDayAndTime(record.foundAt)}`);
	const refusal = $derived(form?.refusal ?? '');
</script>

<svelte:head>
	<title>{title} — {breachLogTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={breachLogCrumbsFor(organisation)} {title}>
	<BreachRuleNote />
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	<BreachCountdown {record} />
	<BreachRecordPanel {record} {refusal} />
	<BreachDecisionPanel {record} {refusal} />
</div>
