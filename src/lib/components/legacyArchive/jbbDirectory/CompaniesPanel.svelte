<script lang="ts">
	import CompaniesFilters from './CompaniesFilters.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FirmsTable from './FirmsTable.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { archiveHref } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import type { DirectoryPage } from '$lib/server/legacyArchives/jbb/directory/directoryPage';

	let { companies }: { companies: NonNullable<DirectoryPage['companies']> } = $props();

	const { filters, standingTabs } = $derived(companies);
	const selectedStanding = $derived(filters.standing);

	const viewTabs = [
		{ key: 'companies', label: 'Companies', count: null, href: archiveHref('/directory') },
		{ key: 'compliance', label: 'Compliance register', count: null, href: archiveHref('/directory/compliance') }
	];
</script>

<TabStrip tabs={viewTabs} selectedKey="companies" />
<CompaniesFilters {filters} countText={companies.countText} />
<DashboardPanel>
	<div class="px-6 pt-2"><TabStrip tabs={standingTabs} selectedKey={selectedStanding} /></div>
	<FirmsTable rows={companies.rows} />
</DashboardPanel>
