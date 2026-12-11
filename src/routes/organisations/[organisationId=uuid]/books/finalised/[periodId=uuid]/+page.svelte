<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import StatementTable from '$lib/components/books/StatementTable.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { booksOrganisation, name, words, statements, listHref } = $derived(data);
	const crumbs = $derived([{ label: 'Finalised periods', href: listHref }]);
</script>

<svelte:head>
	<title>{name} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={name}>
	<p class="text-sm text-ink-subtle">{words}. Kept as it was finalised; it never changes.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	{#each statements as statement (statement.key)}
		<DashboardPanel title={statement.title}>
			<p class="text-sm text-ink-subtle">{statement.caption}</p>
			<div class="overflow-x-auto">
				<StatementTable {statement} />
			</div>
		</DashboardPanel>
	{/each}
</div>
