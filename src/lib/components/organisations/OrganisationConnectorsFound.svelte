<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { OrganisationConnector } from '$lib/data/organisationConnectors';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { organisationName, connectors }: { organisationName: string; connectors: OrganisationConnector[] } = $props();

	const columns: RecordsColumn<OrganisationConnector>[] = [
		{ key: 'name', label: 'Connector', sortValue: (connector) => connector.name },
		{ key: 'holds', label: 'What it holds' }
	];
	const noneFound = $derived(`None recorded yet. Run the one prompt in your Claude: it lists the connectors switched on for ${organisationName} and records what each holds.`);
</script>

<DashboardPanel title={`Where ${organisationName} keeps its work`}>
	<RecordsTable label="Connectors found" {columns} rows={connectors} keyOf={(connector) => connector.name} isCardsOnPhone emptyMessage={noneFound}>
		{#snippet cells(connector)}
			<RecordsCell>{connector.name}</RecordsCell>
			<RecordsCell label="What it holds">{connector.holds}</RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
