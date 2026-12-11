<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import CompanyDeadlinesTable from './CompanyDeadlinesTable.svelte';
	import { dueSoonPanelTitle } from './companyDeadlinesWords';
	import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';

	let { deadlines }: { deadlines: CompanyDeadline[] } = $props();
</script>

{#if deadlines.length > 0}
	<DashboardPanel title={dueSoonPanelTitle} count={deadlines.length} class="border-negative">
		<CompanyDeadlinesTable {deadlines} label={dueSoonPanelTitle} />
	</DashboardPanel>
{/if}
