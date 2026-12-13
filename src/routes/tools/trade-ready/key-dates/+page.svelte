<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import KeyDatesList from '$lib/components/tradeReady/KeyDatesList.svelte';
	import MissedDeadlinePanel from '$lib/components/tradeReady/MissedDeadlinePanel.svelte';
	import NextKeyDateCard from '$lib/components/tradeReady/NextKeyDateCard.svelte';
	import SourceLine from '$lib/components/tradeReady/SourceLine.svelte';
	import { leadClasses, panelClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { isPaidUnder20Thousand, isSelfEmployed } from '$lib/data/tradeReady/answerReadings';
	import { keyDatesAfter } from '$lib/data/tradeReady/keyDates/keyDates';

	const context = tradeReady();
	const { keyDates: wording } = $derived(context.wording);
	const { device, rules } = context;
	const answers = $derived(device.answers);
	const isInMakingTaxDigital = $derived(isSelfEmployed(answers) && !isPaidUnder20Thousand(answers));
	const hasAnsweredPay = $derived(answers.payBracket !== undefined);
	const keyDates = $derived(keyDatesAfter(new Date(), isInMakingTaxDigital));
	const [next] = $derived(keyDates);
	const { sourceUrl } = rules.filingDeadlines;
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead} {#if !hasAnsweredPay}{wording.answerChecklist}{/if}</p>
</section>
{#if next !== undefined}<NextKeyDateCard keyDate={next} />{/if}
<section class={panelClasses} aria-label={wording.datesLabel}>
	<KeyDatesList {keyDates} />
	<SourceLine {sourceUrl} checkedOn={rules.verifiedOn} />
</section>
<MissedDeadlinePanel />
