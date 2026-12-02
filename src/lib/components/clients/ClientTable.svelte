<script lang="ts">
	import ClientRow from './ClientRow.svelte';
	import { broughtInByName } from '$lib/data/broughtInByName';
	import type { ClientSummary } from '$lib/server/clients/listClients';
	import type { PitchStanding } from '$lib/data/websitePitch/pitchSteps';
	import type { WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';
	import type { StaffMember } from '$lib/server/projects/getStaffDirectory';

	let {
		clients,
		staffMembers,
		websiteChecks = {},
		pitchStandings = {}
	}: {
		clients: ClientSummary[];
		staffMembers: StaffMember[];
		websiteChecks?: Record<string, WebsiteCheck>;
		pitchStandings?: Record<string, PitchStanding>;
	} = $props();
</script>

<ul class="divide-y divide-hairline rounded-2xl border border-hairline">
	{#each clients as client (client.id)}
		<ClientRow
			{client}
			broughtInBy={broughtInByName(staffMembers, client.ownerId)}
			websiteCheck={websiteChecks[client.id] ?? null}
			pitchStanding={pitchStandings[client.id] ?? null}
		/>
	{/each}
</ul>
