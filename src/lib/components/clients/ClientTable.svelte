<script lang="ts">
	import ClientRow from './ClientRow.svelte';
	import { broughtInByName } from '$lib/data/broughtInByName';
	import type { ClientSummary } from '$lib/server/clients/listClients';
	import type { WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';
	import type { StaffMember } from '$lib/server/projects/getStaffDirectory';

	let {
		clients,
		staffMembers,
		websiteChecks = {}
	}: { clients: ClientSummary[]; staffMembers: StaffMember[]; websiteChecks?: Record<string, WebsiteCheck> } = $props();
</script>

<ul class="divide-y divide-hairline rounded-2xl border border-hairline">
	{#each clients as client (client.id)}
		<ClientRow {client} broughtInBy={broughtInByName(staffMembers, client.ownerId)} websiteCheck={websiteChecks[client.id] ?? null} />
	{/each}
</ul>
