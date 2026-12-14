<script lang="ts">
	import ContractorsReportFacts from '$lib/components/legacyArchive/jbbContractorsReports/ContractorsReportFacts.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PrintedReportSection from '$lib/components/legacyArchive/jbbContractorsReports/PrintedReportSection.svelte';
	import { contractorsReportsHrefOf } from '$lib/legacyArchives/jbb/contractorsReports/reportListing';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { listDayOf } from '$lib/legacyArchives/jbb/contractorsReports/reportDates';
	import { reportTitleOf } from '$lib/legacyArchives/jbb/contractorsReports/archivedContractorsReport';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, report, sections } = $derived(data);
	const title = $derived(reportTitleOf(report));
</script>

<svelte:head>
	<title>{title} — {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={contractorsReportsHrefOf(project.projectId)} class="text-sm text-ink-subtle hover:text-ink">← All reports</a>
	<p class="font-mono text-sm text-ink-subtle">{project.reference} · {project.name}</p>
	<PageTitle size="compact">{title}</PageTitle>
	<p class="text-sm text-ink-subtle">Week ending {listDayOf(report.periodEnd)}</p>
	<DashboardPanel title="The report">
		<ContractorsReportFacts {report} />
	</DashboardPanel>
	<DashboardPanel title="As it will print">
		<div class="space-y-4">
			{#each sections as section (section.title)}
				<PrintedReportSection {section} />
			{/each}
		</div>
	</DashboardPanel>
</div>
