<script lang="ts">
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import { daysOf, signedPoundsOf, wholePoundsOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import type { WeekPlan } from '$lib/legacyArchives/jbb/labour/weekPlan';

	let { plan }: { plan: WeekPlan } = $props();

	const variance = $derived(signedPoundsOf(plan.actualCost - plan.plannedCost));
</script>

<div class="grid grid-cols-1 gap-2 sm:gap-3 md:grid-cols-3">
	<StatTile label="Forecast labour cost" value={wholePoundsOf(plan.plannedCost)} />
	<StatTile label="Planned worker-days" value={daysOf(plan.plannedDays)} caption={`${plan.notInDays} not in`} />
	<StatTile label="Actual so far" value={wholePoundsOf(plan.actualCost)} caption={`${plan.loggedDays} logged · ${variance} against forecast`} />
</div>
