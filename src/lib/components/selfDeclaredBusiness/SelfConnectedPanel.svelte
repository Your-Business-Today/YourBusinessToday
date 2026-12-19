<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import SelfConnectedRow from './SelfConnectedRow.svelte';
	import { panelListClasses } from '$lib/components/workspace/workspaceStyles';
	import type { SelfConnectedBusiness } from '$lib/server/selfDeclaredBusiness/selfConnectedBusinesses';
	import type { LeadChoice } from './leadChoice';

	let { businesses, leads }: { businesses: SelfConnectedBusiness[]; leads: LeadChoice[] } = $props();
</script>

<DashboardPanel title="Connected by themselves" count={businesses.length}>
	<p class="px-4 pt-3 text-xs text-ink-subtle">
		These businesses opened their own brain through their Claude and are held to it, within limits, until you link them to a lead
		or add them as a new one.
	</p>
	<ul class={panelListClasses}>
		{#each businesses as business (business.organisationId)}
			<SelfConnectedRow {business} {leads} />
		{/each}
	</ul>
</DashboardPanel>
