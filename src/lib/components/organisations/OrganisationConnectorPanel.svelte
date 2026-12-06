<script lang="ts">
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';

	let { organisationName, address }: { organisationName: string; address: string } = $props();
</script>

<DashboardPanel title={`Connector for ${organisationName} alone`}>
	<div class="flex min-w-0 items-center gap-3 px-4 py-4">
		<code class="min-w-0 flex-1 truncate font-mono text-sm text-chalk">{address}</code>
		<CopyTextButton text={address} label="Copy" />
	</div>
	<p class="border-t border-hairline px-4 py-3 text-sm text-chalk/60">
		Add this address as a connector in the Claude Project you keep for {organisationName}: what is waiting on you, the
		one-item turn and the count of open work then show only {organisationName}'s work there. A connector is a setting
		of a Claude account, so add it on each Claude licence you use.
	</p>
</DashboardPanel>
