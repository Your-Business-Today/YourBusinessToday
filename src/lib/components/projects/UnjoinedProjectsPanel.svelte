<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ProjectStatusBadge from './ProjectStatusBadge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { addMeAction, addMeFields } from '$lib/data/addMeToProject';
	import type { UnjoinedProject } from '$lib/server/projects/everyProject/getUnjoinedProjects';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { projects }: { projects: UnjoinedProject[] } = $props();

	const columns: RecordsColumn<UnjoinedProject>[] = [
		{ key: 'name', label: 'Project', sortValue: (project) => project.name },
		{ key: 'owner', label: 'Owner', sortValue: (project) => project.ownerName },
		{ key: 'organisation', label: 'Organisation', isWideOnly: true },
		{ key: 'status', label: 'Status' },
		{ key: 'addMe', label: 'Join' }
	];
</script>

{#if projects.length > 0}
<DashboardPanel title="Projects you are not on" count={projects.length} class="mt-8">
	<RecordsTable
		label="Projects you are not on"
		{columns}
		rows={projects}
		keyOf={(project) => project.id}
		isCardsOnPhone
		emptyMessage="You are on every project."
	>
		{#snippet cells(project)}
			<RecordsCell>{project.name}</RecordsCell>
			<RecordsCell>{project.ownerName}</RecordsCell>
			<RecordsCell isWideOnly>{project.organisationName}</RecordsCell>
			<RecordsCell><ProjectStatusBadge status={project.status} /></RecordsCell>
			<RecordsCell>
				<form method="POST" action={addMeAction}>
					<input type="hidden" name={addMeFields.projectId} value={project.id} />
					<Button type="submit">Add me</Button>
				</form>
			</RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
{/if}
