<script lang="ts">
	import type { KeptRow } from '$lib/legacyArchives/jbb/financials/financialsExport';
	import type { CashflowStatement } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowStatement';
	import { addBackOf, completionReleaseNoteOf, finalReleaseNoteOf } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowDisplay';
	import { completionToneOf } from '$lib/legacyArchives/jbb/finance/cashflow/statementLines';
	import { completionExplanations } from '$lib/legacyArchives/jbb/finance/cashflow/completionExplanations';
	import { profitMoneyOf } from '$lib/legacyArchives/jbb/finance/profit/profitDisplay';
	import CashflowLine from './CashflowLine.svelte';

	let { statement, retentionTerms }: { statement: CashflowStatement; retentionTerms: KeptRow | null } = $props();

	const { claim, practicalCompletion, projectCompletion, completionReleaseAddBack, finalReleaseAddBack } = $derived(statement);
	const { schedule } = $derived(claim);
</script>

<CashflowLine
	label="Retention release 1"
	figure={addBackOf(completionReleaseAddBack)}
	explanation={completionExplanations.completionRelease}
	notes={[completionReleaseNoteOf(retentionTerms, schedule?.completion)]}
/>
<CashflowLine
	label="Practical completion cashflow"
	figure={profitMoneyOf(practicalCompletion)}
	tone={completionToneOf(practicalCompletion)}
	explanation={completionExplanations.practicalCompletion}
	isTotal
/>
<CashflowLine
	label="Retention release 2"
	figure={addBackOf(finalReleaseAddBack)}
	explanation={completionExplanations.finalRelease}
	notes={[finalReleaseNoteOf(retentionTerms, schedule?.final)]}
/>
<CashflowLine
	label="Project completion cashflow"
	figure={profitMoneyOf(projectCompletion)}
	tone={completionToneOf(projectCompletion)}
	explanation={completionExplanations.projectCompletion}
	isTotal
/>
