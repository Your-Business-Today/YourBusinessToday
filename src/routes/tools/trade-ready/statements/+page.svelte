<script lang="ts">
	import { downloadTextFile } from '$lib/client/downloadFile';
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SourceLine from '$lib/components/tradeReady/SourceLine.svelte';
	import StatementForm from '$lib/components/tradeReady/StatementForm.svelte';
	import StatementLog from '$lib/components/tradeReady/StatementLog.svelte';
	import StatementTotalsPanel from '$lib/components/tradeReady/StatementTotalsPanel.svelte';
	import { leadClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { constructionRulesCheckedOn } from '$lib/data/taxCalculator/constructionRules';
	import { contractorsIn, totalsOf } from '$lib/data/tradeReady/statements/statementLog';
	import { statementsCsv, statementsCsvFileName } from '$lib/data/tradeReady/statements/statementsCsv';
	import { lastEndedMonthIndex, taxMonthsOf } from '$lib/data/tradeReady/statements/taxMonths';
	import { todayAsIsoDate } from '$lib/data/tradeReady/tradeReadyFormatting';
import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';
	import StatementsNextDue from '$lib/components/tradeReady/StatementsNextDue.svelte';
	import { goto } from '$app/navigation';

	const context = tradeReady();
	const { statements: wording } = $derived(context.wording);
	const { device, rules } = context;
	const { statements } = device;
	const { constructionIndustryScheme, taxYear } = rules;
	const months = taxMonthsOf(rules);
	const entries = $derived(statements.entries);
	const totals = $derived(totalsOf(entries));

	function useInRefundCheck(): void {
		device.paid = String(Math.round(totals.gross));
		device.exactDeducted = String(totals.cis);
		device.isUsingExactDeducted = true;
		goto(tradeReadyPaths.refundCheck);
	}

	function download(): void {
		const monthLabel = (taxMonth: number) => wording.monthTo(months[taxMonth].endsOn);
		downloadTextFile(statementsCsvFileName(taxYear), statementsCsv(entries, { headings: wording.csvHeadings, monthLabel }), 'text/csv');
	}
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead}</p>
	<StatementsNextDue {months} />
</section>
<StatementForm {months} contractors={contractorsIn(entries)} startingMonth={lastEndedMonthIndex(months, todayAsIsoDate())} />
<StatementLog {months} />
{#if entries.length > 0}
	<StatementTotalsPanel {totals} onUse={useInRefundCheck} onDownload={download} />
{/if}
<SourceLine sourceUrl={constructionIndustryScheme.sourceUrl} checkedOn={constructionRulesCheckedOn} />
