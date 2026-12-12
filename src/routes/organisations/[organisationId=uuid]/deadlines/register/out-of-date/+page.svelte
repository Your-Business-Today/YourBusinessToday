<script lang="ts">
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import OutOfDateForm from '$lib/components/deadlines/OutOfDateForm.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { outOfDateIntroduction, outOfDateTitle, registerTitle } from '$lib/components/deadlines/renewalsRegisterWords';
	import { registerCrumbsFor } from '$lib/components/deadlines/registerCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { deadlinesOrganisation: organisation, rows } = $derived(data);
</script>

<svelte:head>
	<title>{outOfDateTitle} — {registerTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={registerCrumbsFor(organisation)} title={outOfDateTitle}>
	<p class="text-sm text-ink-subtle">{outOfDateIntroduction(rows.length)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	<OutOfDateForm {rows} refusal={form?.refusal ?? ''} />
</div>
