<script lang="ts">
	import ChangesTable from '$lib/components/changes/ChangesTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import type { OfficerChangesReading } from '$lib/data/changes/officerChanges';

	let { reading }: { reading: OfficerChangesReading } = $props();

	const { changes, unreadReason } = $derived(reading);
</script>

<DashboardPanel title="Changes" count={changes.length}>
	<ChangesTable {changes} emptyMessage={unreadReason ?? 'Companies House lists no appointments or resignations.'} />
</DashboardPanel>
