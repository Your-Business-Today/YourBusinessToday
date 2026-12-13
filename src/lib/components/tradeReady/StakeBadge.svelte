<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { BadgeTone } from '$lib/components/site/badgeTones';
	import { isWorthShowing, type Stake, type StakeKind } from '$lib/data/tradeReady/checklistStakes';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';

	let { stake, stopsYouWorking }: { stake: Stake; stopsYouWorking: string } = $props();

	const tones: Record<StakeKind, BadgeTone> = {
		refund: 'positive',
		saving: 'positive',
		tiedUp: 'warning',
		cash: 'warning',
		penalty: 'negative',
		risk: 'negative',
		none: 'neutral',
		site: 'notStarted'
	};
	const nothingAtStakeLabel = '£0';
	const label = $derived(stake.amount === null ? stopsYouWorking : isWorthShowing(stake.amount) ? formatPounds(stake.amount) : nothingAtStakeLabel);
</script>

<Badge {label} tone={tones[stake.kind]} />
