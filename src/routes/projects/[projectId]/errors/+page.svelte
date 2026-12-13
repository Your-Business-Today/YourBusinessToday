<script lang="ts">
	import DevelopmentTabs from '$lib/components/projects/DevelopmentTabs.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ErrorKeyPanel from '$lib/components/projectErrors/ErrorKeyPanel.svelte';
	import ProjectErrorsTable from '$lib/components/projectErrors/ProjectErrorsTable.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { developmentPages } from '$lib/components/projects/developmentPages';
	import { errorsTitle } from '$lib/components/projectErrors/errorLogWords';
	import { projectErrorStatuses } from '$lib/data/projectErrors/projectErrorRules';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const project = $derived(data.project);
	const openCount = $derived(data.errors.filter((error) => error.status === projectErrorStatuses.open).length);
	const madeKey = $derived(form !== null && 'madeKey' in form ? (form.madeKey ?? null) : null);
</script>

<svelte:head>
	<title>{errorsTitle} — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project} />

<div class={workspaceBodyClasses}>
	<DevelopmentTabs projectId={project.id} selected={developmentPages.errors} counts={data.developmentTabCounts} />
	<DashboardPanel title={errorsTitle} count={openCount}>
		<ProjectErrorsTable errors={data.errors} />
	</DashboardPanel>
	<ErrorKeyPanel doorAddress={data.doorAddress} keyMadeAt={data.keyMadeAt} {madeKey} isOwner={data.isOwner} />
</div>
