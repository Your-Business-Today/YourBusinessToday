<script lang="ts">
	import { sparklineArea, sparklinePoints, sparklineViewBox } from './sparkline';
	import { appMockupCashChart } from '$lib/data/home/appMockup';

	const points = sparklinePoints(appMockupCashChart.values);
	const area = sparklineArea(points);
</script>

<div class="flex flex-col gap-1 rounded-md border border-line bg-surface p-2">
	<p class="text-[0.42rem] font-medium text-ink-muted">{appMockupCashChart.title}</p>
	<svg viewBox={sparklineViewBox} preserveAspectRatio="none" class="h-14 w-full">
		<path d={area} class="fill-action" />
		<polyline {points} class="fill-none stroke-action" stroke-width="1.2" stroke-linejoin="round" />
	</svg>
</div>
