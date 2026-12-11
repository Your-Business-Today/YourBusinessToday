<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { booksNewCostPathOf } from '$lib/data/books/page/booksPaths';
	import { costsToMapPathOf } from '$lib/data/books/page/costMappingPaths';
	import CostsTable from '$lib/components/books/CostsTable.svelte';
	import { costTabsOf } from '$lib/components/books/costTabs';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { costsOnTab, describeOwedToSuppliers, type CostTabKey } from '$lib/data/books/page/costRows';

	let { data, form } = $props();

	const costsTitle = framePageLabels.costs;
	const emptyMessages: Record<CostTabKey, string> = {
		unpaid: 'Nothing is owed to a supplier.',
		paid: 'No cost is paid yet.',
		all: 'The books hold no costs yet. Record one here, or your Claude records them through the Your Business Today connector.'
	};
	const { costs, booksOrganisation } = $derived(data);
	let selectedTab: CostTabKey = $state('unpaid');
	const tabs = $derived(costTabsOf(costs));
	const shownCosts = $derived(costsOnTab(costs, selectedTab));
	const pressMessage = $derived(form?.pressMessage);
</script>

<svelte:head>
	<title>{costsTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={costsTitle}>
	{#snippet actions()}
		<Button href={costsToMapPathOf(booksOrganisation.id)}>Costs to map</Button>
		<Button look="primary" href={booksNewCostPathOf(booksOrganisation.id)}>Record a cost</Button>
	{/snippet}
	<p class="text-sm text-ink-subtle">{describeOwedToSuppliers(costs)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<nav aria-label="Costs by whether they are paid">
		<TabStrip {tabs} bind:selectedKey={() => selectedTab, (key) => (selectedTab = key as CostTabKey)} />
	</nav>
	<DashboardPanel>
		<CostsTable costs={shownCosts} emptyMessage={emptyMessages[selectedTab]} />
	</DashboardPanel>
</div>
