<script lang="ts">
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { clientStageLabels, type ClientStage } from '$lib/data/clientLifecycle';
	import type { SalesRegister } from '$lib/data/salesRegisters';
	import { approvedStage } from '$lib/data/prospectApproval';
	import { websitePitchLabel, websitePitchParameter } from '$lib/data/websiteCheck/websiteCheck';

	let {
		register,
		chosenStage,
		stageCounts,
		totalCount,
		pitchCount,
		isPitchOnly
	}: {
		register: SalesRegister;
		chosenStage: ClientStage | null;
		stageCounts: Record<ClientStage, number>;
		totalCount: number;
		pitchCount: number;
		isPitchOnly: boolean;
	} = $props();

	const everyStageKey = 'all';

	const tabs = $derived([
		{ key: everyStageKey, label: 'All', count: totalCount, href: register.path },
		...register.stages.map((stage) => ({
			key: stage,
			label: clientStageLabels[stage],
			count: stageCounts[stage],
			href: `${register.path}?stage=${stage}`
		})),
		...pitchTabs()
	]);

	function pitchTabs() {
		if (!register.stages.includes(approvedStage)) return [];
		return [{ key: websitePitchParameter, label: websitePitchLabel, count: pitchCount, href: `${register.path}?${websitePitchParameter}` }];
	}

	const selectedKey = $derived(isPitchOnly ? websitePitchParameter : (chosenStage ?? everyStageKey));
</script>

<TabStrip {tabs} {selectedKey} />
