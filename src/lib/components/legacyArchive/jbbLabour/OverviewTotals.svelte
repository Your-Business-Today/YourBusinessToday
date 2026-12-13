<script lang="ts">
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import { daysOf, wholePoundsOf } from '$lib/legacyArchives/jbb/labour/labourFigures';

	let { projectedSpend, timeOffCost, workedDays }: { projectedSpend: number; timeOffCost: number; workedDays: number } = $props();
</script>

<div class="grid grid-cols-1 gap-2 sm:gap-3 md:grid-cols-3">
	<StatTile label="Projected labour spend" value={wholePoundsOf(projectedSpend)} caption="contracted days at each day rate" />
	<StatTile label="Time off logged" value={`−${wholePoundsOf(timeOffCost)}`} caption="holiday and days not worked" />
	<StatTile label="Days worked" value={daysOf(workedDays)} caption="from the timesheets kept" />
</div>
