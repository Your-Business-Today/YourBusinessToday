<script lang="ts">
	import { enteredOf, type ArchivedContractorsReport } from '$lib/legacyArchives/jbb/contractorsReports/archivedContractorsReport';
	import { listDayOf } from '$lib/legacyArchives/jbb/contractorsReports/reportDates';
	import { reportPeriodOf } from '$lib/legacyArchives/jbb/contractorsReports/reportListing';

	let { report }: { report: ArchivedContractorsReport } = $props();

	const facts = $derived([
		{ label: 'Valuation No.', value: enteredOf(report.valuationNumber) },
		{ label: 'Programme reference', value: enteredOf(report.programmeReference) },
		{ label: 'Prepared by', value: enteredOf(report.preparedByName) },
		{ label: 'Issued to', value: enteredOf(report.issuedTo) },
		{ label: 'Date of issue', value: listDayOf(report.dateOfIssue) },
		{ label: 'Period', value: reportPeriodOf(report) }
	]);
</script>

<dl class="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
	{#each facts as fact (fact.label)}
		<div>
			<dt class="text-ink-subtle">{fact.label}</dt>
			<dd class="text-ink">{fact.value}</dd>
		</div>
	{/each}
</dl>
