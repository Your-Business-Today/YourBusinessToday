<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormLinksTable from './FormLinksTable.svelte';
	import FormPacksTable from './FormPacksTable.svelte';
	import FormsSectionTabs from './FormsSectionTabs.svelte';
	import type { ArchivedFormLink, ArchivedFormPack } from '$lib/legacyArchives/jbb/forms/formLinks';

	let { links, packs }: { links: ArchivedFormLink[]; packs: ArchivedFormPack[] } = $props();
</script>

<FormsSectionTabs section="sent" />
<h2 class="font-display text-lg font-semibold">New starter packs</h2>
<DashboardPanel>
	<FormPacksTable {packs} />
</DashboardPanel>
<h2 class="font-display text-lg font-semibold">Links sent</h2>
<DashboardPanel>
	<FormLinksTable {links} />
</DashboardPanel>
