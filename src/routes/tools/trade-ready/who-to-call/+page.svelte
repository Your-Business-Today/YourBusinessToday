<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import FreeHelpPanel from '$lib/components/tradeReady/FreeHelpPanel.svelte';
	import HelplineCard from '$lib/components/tradeReady/HelplineCard.svelte';
	import { leadClasses, panelClasses, smallPrintClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { cisHelpline, helplineOpeningHours, selfAssessmentHelpline } from '$lib/data/taxCalculator/hmrcHelplines';

	const context = tradeReady();
	const { whoToCall: wording } = $derived(context.wording);
	const { opensAtHour, closesAtHour } = helplineOpeningHours;
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead(opensAtHour, closesAtHour)}</p>
</section>
<section class="grid gap-4 sm:grid-cols-2" aria-label={wording.helplinesLabel}>
	<HelplineCard
		heading={wording.selfAssessmentHeading}
		number={selfAssessmentHelpline.number}
		covers={wording.selfAssessmentCovers}
		sourceUrl={selfAssessmentHelpline.sourceUrl}
	/>
	<HelplineCard heading={wording.cisHeading} number={cisHelpline.number} covers={wording.cisCovers} sourceUrl={cisHelpline.sourceUrl} />
</section>
<section class={panelClasses} aria-label={wording.haveReadyHeading}>
	<h2 class="font-display text-xl font-medium">{wording.haveReadyHeading}</h2>
	<ul class="flex list-disc flex-col gap-1 pl-5 text-ink-muted">
		{#each wording.haveReadyItems as item (item)}<li>{item}</li>{/each}
	</ul>
	<p class={smallPrintClasses}>{wording.noReadOut}</p>
</section>
<section class={panelClasses} aria-label={wording.ratherNotPhoneHeading}>
	<h2 class="font-display text-xl font-medium">{wording.ratherNotPhoneHeading}</h2>
	<p class="text-ink-muted">{wording.ratherNotPhone}</p>
</section>
<section class="flex flex-col gap-3 rounded-md border border-negative bg-negative-ground p-5" aria-label={wording.fakeCallHeading}>
	<h2 class="font-display text-xl font-medium text-negative">{wording.fakeCallHeading}</h2>
	<p class="text-ink">{wording.fakeCall}</p>
</section>
<FreeHelpPanel />
