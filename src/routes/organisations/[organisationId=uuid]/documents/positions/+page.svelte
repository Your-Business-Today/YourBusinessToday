<script lang="ts">
	import ContractPositionAddForm from '$lib/components/organisations/positions/ContractPositionAddForm.svelte';
	import ContractPositionList from '$lib/components/organisations/positions/ContractPositionList.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const positionsTitle = 'Contract positions';
	const { organisationId, organisationName, positions } = $derived(data);
	const documentsCrumb = $derived({ label: 'Documents', href: `/organisations/${organisationId}/documents` });
</script>

<svelte:head>
	<title>{positionsTitle} — {organisationName} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[documentsCrumb]} title={positionsTitle}>
	<p class="text-sm text-ink-subtle">
		What {organisationName} will and will not agree to in a contract. When your Claude reviews a contract here, it reads it against these and
		keeps them with the review.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<ContractPositionList {positions} />
		<ContractPositionAddForm />
	</div>
</div>
