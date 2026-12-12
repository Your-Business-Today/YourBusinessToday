<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RenewalsRegisterTable from './RenewalsRegisterTable.svelte';
	import { expiringSoonTitle } from './renewalsRegisterWords';
	import type { RegisterRow } from '$lib/data/renewalsRegister/renewalEntry';

	let { rows, organisationId }: { rows: RegisterRow[]; organisationId: string } = $props();
</script>

{#if rows.length > 0}
	<DashboardPanel title={expiringSoonTitle} count={rows.length} class="border-negative">
		<RenewalsRegisterTable {rows} {organisationId} label={expiringSoonTitle} />
	</DashboardPanel>
{/if}
