<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import AccountClosureCard from './AccountClosureCard.svelte';
	import type { AccountClosureConfirmation } from '$lib/data/accountClosure/accountClosureConfirmation';

	let { confirmations }: { confirmations: AccountClosureConfirmation[] } = $props();
</script>

<DashboardPanel title="Accounts closed: confirmations sent" count={confirmations.length} isPadded>
	<div class="flex flex-col gap-4">
		{#each confirmations as confirmation (confirmation.id)}
			<AccountClosureCard {confirmation} />
		{/each}
	</div>
</DashboardPanel>
