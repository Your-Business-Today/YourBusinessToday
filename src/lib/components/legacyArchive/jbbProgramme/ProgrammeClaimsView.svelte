<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ExtensionOfTimeList from './ExtensionOfTimeList.svelte';
	import LadClaimList from './LadClaimList.svelte';
	import NoticeOfDelayList from './NoticeOfDelayList.svelte';
	import type { ProgrammeClaims } from '$lib/legacyArchives/jbb/programme/programmeClaims';

	let { claims }: { claims: ProgrammeClaims } = $props();

	const { notices, extensions, lads } = $derived(claims);
</script>

<DashboardPanel title="Notices of Delay — raised by Jewel (JCT ICD 2024 cl. 2.19)">
	<NoticeOfDelayList {notices} />
</DashboardPanel>
<DashboardPanel title="Extensions of Time — raised by Jewel (JCT ICD 2024 cl. 2.19/2.20)">
	<ExtensionOfTimeList {extensions} />
</DashboardPanel>
<DashboardPanel title="Liquidated Damages — claimed by the client against Jewel">
	<LadClaimList {lads} />
</DashboardPanel>
