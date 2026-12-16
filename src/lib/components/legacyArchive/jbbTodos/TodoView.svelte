<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TodoActivityList from './TodoActivityList.svelte';
	import TodoTasksList from './TodoTasksList.svelte';
	import TodosTable from './TodosTable.svelte';
	import type { TodoPage } from '$lib/server/legacyArchives/jbb/todos/todoPage';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { todoFactsOf } from '$lib/legacyArchives/jbb/todos/todoDetail';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: TodoPage } = $props();

	const { todo } = $derived(page);
	const panelHeadingClasses = 'px-6 pt-4 text-base font-semibold text-ink';
</script>

<svelte:head>
	<title>{todo.reference}: {todo.title} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={archiveHref('/todos')} class="text-sm text-ink-subtle hover:text-ink">← All to-dos</a>
	<p class="font-mono text-sm text-ink-subtle">{todo.reference}</p>
	<PageTitle size="compact">{todo.title}</PageTitle>
	<div class="flex flex-wrap items-center gap-2"><Badge {...todo.state} /></div>
	<DashboardPanel>
		<ArchivedLabelledList items={todoFactsOf(todo)} />
		<ArchivedLabelledList items={[{ label: 'Detail', value: keptTextOf(todo.notes) }]} />
	</DashboardPanel>
	<DashboardPanel>
		<h2 class={panelHeadingClasses}>Checklist</h2>
		<TodoTasksList tasks={page.tasks} />
	</DashboardPanel>
	<DashboardPanel>
		<h2 class={panelHeadingClasses}>Activity</h2>
		<TodoActivityList activity={page.activity} />
	</DashboardPanel>
	<DashboardPanel>
		<h2 class={panelHeadingClasses}>Linked to-dos</h2>
		<TodosTable todos={page.linked} emptyMessage="No to-dos linked to this one." isShowingScope />
	</DashboardPanel>
</div>
