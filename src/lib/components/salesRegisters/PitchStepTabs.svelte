<script lang="ts">
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { pitchFilterLabels, pitchNotStarted, pitchSteps, type PitchFilter } from '$lib/data/websitePitch/pitchSteps';
	import { websitePitchParameter } from '$lib/data/websiteCheck/websiteCheck';
	import type { SalesRegister } from '$lib/data/salesRegisters';

	let {
		register,
		pitchFilter,
		pitchCount,
		pitchFilterCounts
	}: {
		register: SalesRegister;
		pitchFilter: PitchFilter | null;
		pitchCount: number;
		pitchFilterCounts: Record<PitchFilter, number>;
	} = $props();

	const everyStepKey = 'every_step';
	const filters: PitchFilter[] = [pitchNotStarted, ...pitchSteps];

	const tabs = $derived([
		{ key: everyStepKey, label: 'Every step', count: pitchCount, href: `${register.path}?${websitePitchParameter}` },
		...filters.map((filter) => ({
			key: filter,
			label: pitchFilterLabels[filter],
			count: pitchFilterCounts[filter],
			href: `${register.path}?${websitePitchParameter}=${filter}`
		}))
	]);
</script>

<TabStrip {tabs} selectedKey={pitchFilter ?? everyStepKey} />
