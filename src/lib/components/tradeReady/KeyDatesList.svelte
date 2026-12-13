<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { quarterlyUpdateKind, type KeyDateAhead } from '$lib/data/tradeReady/keyDates/keyDates';
	import KeyDateRow from './KeyDateRow.svelte';

	let { keyDates }: { keyDates: KeyDateAhead[] } = $props();

	const context = tradeReady();
	const { keyDates: wording } = $derived(context.wording);
	const { constructionIndustryScheme } = context.rules;
	const { taxMonthEndsOnDay, statementDueDaysAfterTaxMonth } = constructionIndustryScheme;
</script>

<ul aria-label={wording.datesLabel}>
	{#each keyDates as keyDate, position (`${keyDate.kind} ${keyDate.dueOn}`)}
		{@const { title, detail } = wording.kinds[keyDate.kind]}
		<KeyDateRow
			day={wording.dayOf(keyDate.dueOn)}
			when={wording.monthAndYearOf(keyDate.dueOn)}
			{title}
			detail={detail(keyDate)}
			tag={keyDate.kind === quarterlyUpdateKind ? wording.makingTaxDigitalTag : undefined}
			isNext={position === 0}
		/>
	{/each}
	<KeyDateRow
		day={wording.statementDay(taxMonthEndsOnDay + statementDueDaysAfterTaxMonth)}
		when={wording.monthly}
		title={wording.statementTitle}
		detail={wording.statementDetail(statementDueDaysAfterTaxMonth)}
	/>
</ul>
