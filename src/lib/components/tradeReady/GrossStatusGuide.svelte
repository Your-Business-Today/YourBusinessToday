<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { constructionRulesCheckedOn, grossStatusFiguresToVerify } from '$lib/data/taxCalculator/constructionRules';
	import { cisHelpline } from '$lib/data/taxCalculator/hmrcHelplines';
	import SourceLine from './SourceLine.svelte';
	import { panelClasses, smallPrintClasses } from './tradeReadyStyles';

	const context = tradeReady();
	const { grossStatus: wording, refund } = $derived(context.wording);
	const { monthsBeforeReapplying, sourceUrl, isStillToVerify } = grossStatusFiguresToVerify;
</script>

<section class={panelClasses} aria-label={wording.applyHeading}>
	<h2 class="font-display text-xl font-medium">{wording.applyHeading}</h2>
	<p class="text-ink-muted">{wording.apply(cisHelpline.number)}</p>
	<h2 class="font-display text-xl font-medium">{wording.keepingHeading}</h2>
	<p class="text-ink-muted">{wording.keeping(monthsBeforeReapplying)}</p>
	<SourceLine {sourceUrl} checkedOn={constructionRulesCheckedOn} {isStillToVerify} />
	<p class={smallPrintClasses}>{refund.guidance}</p>
</section>
