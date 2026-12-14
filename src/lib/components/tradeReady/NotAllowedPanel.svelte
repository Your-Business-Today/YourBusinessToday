<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { constructionRulesCheckedOn } from '$lib/data/taxCalculator/constructionRules';
	import { allowableExpensesSourceUrl, recordKeepingRules } from '$lib/data/taxCalculator/recordKeepingRules';
	import SourceLine from './SourceLine.svelte';
	import { panelClasses, textLinkClasses } from './tradeReadyStyles';

	const context = tradeReady();
	const { expenses } = $derived(context.wording);
</script>

<section class={panelClasses} aria-label={expenses.notAllowedHeading}>
	<h2 class="font-display text-xl font-medium">{expenses.notAllowedHeading}</h2>
	<ul class="flex list-disc flex-col gap-2 pl-5">
		{#each expenses.notAllowed as notAllowed (notAllowed)}<li>{notAllowed}</li>{/each}
	</ul>
	<p class="text-sm text-ink-muted">{expenses.keepRecords(recordKeepingRules.yearsAfterOnlineDeadline)}</p>
	<SourceLine sourceUrl={recordKeepingRules.sourceUrl} checkedOn={constructionRulesCheckedOn} isStillToVerify={recordKeepingRules.isStillToVerify} />
	<a href={allowableExpensesSourceUrl} target="_blank" rel="noopener" class={textLinkClasses}>{expenses.govukLink}</a>
</section>
