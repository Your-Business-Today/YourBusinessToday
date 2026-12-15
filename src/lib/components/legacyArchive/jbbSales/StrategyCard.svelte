<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import StrategyCardFigures from './StrategyCardFigures.svelte';
	import { strategyHrefOf, strategyLineOf, strategySummaryOf, type ArchivedStrategy } from '$lib/legacyArchives/jbb/sales/salesStrategy';
	import type { StrategyFunnel } from '$lib/legacyArchives/jbb/sales/strategyFunnel';

	let { strategy, funnel }: { strategy: ArchivedStrategy; funnel: StrategyFunnel } = $props();
</script>

<article class="relative rounded-md border border-line bg-surface p-6 transition hover:border-line-strong">
	<div class="mb-3 flex items-start justify-between gap-3">
		<div class="min-w-0">
			<h2 class="truncate font-display text-lg font-semibold text-ink">
				<a href={strategyHrefOf(strategy.strategyId)} class="after:absolute after:inset-0">{strategy.name}</a>
			</h2>
			<p class="mt-0.5 text-xs text-ink-subtle">{strategyLineOf(strategy)}</p>
		</div>
		<Badge label={strategy.statusName} tone={strategy.statusTone} />
	</div>
	<p class="mb-2 line-clamp-3 text-sm text-ink-subtle">{strategySummaryOf(strategy)}</p>
	<p class="mb-4 text-xs text-ink-subtle">{strategy.researchLine}</p>
	<StrategyCardFigures {funnel} hasPlan={strategy.approachPlan.trim() !== ''} />
</article>
