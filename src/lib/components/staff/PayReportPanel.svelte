<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { invalidateAll } from '$app/navigation';
	import { addPayReport } from './addPayReport';
	import { reportPanelTitle } from './payWords';
	import { payReportTypes } from '$lib/data/staff/pay/payRules';
	import type { PayReport } from '$lib/data/staff/pay/payPeriod';

	let { reports, reportHref }: { reports: PayReport[]; reportHref: (report: PayReport) => string } = $props();

	let formRound = $state(0);
	let isSaving = $state(false);
	let errorMessage = $state<string | null>(null);

	async function keepReport(event: SubmitEvent) {
		event.preventDefault();
		isSaving = true;
		try {
			errorMessage = await addPayReport(event.currentTarget as HTMLFormElement);
			if (errorMessage === null) formRound += 1;
			await invalidateAll();
		} finally {
			isSaving = false;
		}
	}
</script>

<DashboardPanel title={reportPanelTitle} count={reports.length} isPadded>
	<div class="flex flex-col gap-4">
		{#if reports.length === 0}
			<p class="text-sm">No payroll report is kept on this period yet.</p>
		{:else}
			<ul class="flex flex-col gap-1 text-sm">
				{#each reports as report (report.id)}
					<li><a class="underline" href={reportHref(report)}>{report.filename}</a></li>
				{/each}
			</ul>
		{/if}
		{#key formRound}
			<form onsubmit={keepReport} class="flex flex-col gap-4 md:flex-row md:items-end">
				<FormField label="Payroll report">
					<input type="file" name="file" accept={payReportTypes.join(',')} required />
				</FormField>
				<Button type="submit" look="primary" disabled={isSaving}>Keep the report</Button>
			</form>
			<FormErrorNote message={errorMessage} />
		{/key}
	</div>
</DashboardPanel>
