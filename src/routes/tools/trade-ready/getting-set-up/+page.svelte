<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PhoneLink from '$lib/components/tradeReady/PhoneLink.svelte';
	import SetUpStep from '$lib/components/tradeReady/SetUpStep.svelte';
	import SourceLine from '$lib/components/tradeReady/SourceLine.svelte';
	import UtrLetterExample from '$lib/components/tradeReady/UtrLetterExample.svelte';
	import { leadClasses, panelClasses, smallPrintClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { constructionRulesCheckedOn } from '$lib/data/taxCalculator/constructionRules';
	import { taxReferenceWait } from '$lib/data/taxCalculator/hmrcHelplines';
	import { checklistFiguresFor } from '$lib/data/tradeReady/checklistFigures';
	import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';

	const context = tradeReady();
	const { setUp: wording, shell } = $derived(context.wording);
	const { rules } = context;
	const { filingDeadlines, balancingPaymentDueOn, constructionIndustryScheme, taxYear } = rules;
	const figures = checklistFiguresFor(rules);
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead(figures)}</p>
</section>
<ol class={panelClasses} aria-label={wording.stepsLabel}>
	<SetUpStep number={1} heading={wording.getReadyHeading}>
		<ul class="flex list-disc flex-col gap-1 pl-5 text-ink-muted">
			{#each wording.getReadyItems as item (item)}<li>{item}</li>{/each}
		</ul>
	</SetUpStep>
	<SetUpStep number={2} heading={wording.registerHeading}>
		<p class="text-ink-muted">{wording.register}</p>
		<p class={smallPrintClasses}>{wording.registerWhy(filingDeadlines.registerBy)}</p>
		<SourceLine sourceUrl={filingDeadlines.sourceUrl} checkedOn={rules.verifiedOn} />
	</SetUpStep>
	<SetUpStep number={3} heading={wording.waitHeading}>
		<p class="text-ink-muted">{wording.wait(figures.taxReferenceWaitDays)}</p>
		<UtrLetterExample />
		<p class={smallPrintClasses}>{wording.waitWhy}</p>
		<SourceLine sourceUrl={taxReferenceWait.sourceUrl} checkedOn={constructionRulesCheckedOn} isStillToVerify={taxReferenceWait.isStillToVerify} />
	</SetUpStep>
	<SetUpStep number={4} heading={wording.cisHeading}>
		<p class="text-ink-muted">{wording.cisBeforeNumber} <PhoneLink number={figures.cisHelpline} />.</p>
	</SetUpStep>
	<SetUpStep number={5} heading={wording.tellHeading}>
		<p class="text-ink-muted">{wording.tell(figures)}</p>
		<SourceLine sourceUrl={constructionIndustryScheme.sourceUrl} checkedOn={constructionRulesCheckedOn} />
	</SetUpStep>
	<SetUpStep number={6} heading={wording.paperworkHeading}>
		<p class="text-ink-muted">{wording.paperwork(balancingPaymentDueOn, figures.makingTaxDigitalLowestThreshold)}</p>
		<div><Button size="large" href={tradeReadyPaths.keyDates}>{wording.seeKeyDates}</Button></div>
	</SetUpStep>
</ol>
<section class={panelClasses} aria-label={wording.companyHeading}>
	<h2 class="font-display text-xl font-medium">{wording.companyHeading}</h2>
	<p class="text-ink-muted">{wording.company}</p>
	<p class={smallPrintClasses}>{shell.sourcesLine(formatShortDate(constructionRulesCheckedOn), taxYear)}</p>
</section>
