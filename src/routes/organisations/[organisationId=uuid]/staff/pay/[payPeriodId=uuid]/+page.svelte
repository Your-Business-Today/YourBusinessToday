<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FilePayFiguresForm from '$lib/components/staff/FilePayFiguresForm.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import PayVersionPanel from '$lib/components/staff/PayVersionPanel.svelte';
	import TellPayslipsPanel from '$lib/components/staff/TellPayslipsPanel.svelte';
	import PayPostingsPanel from '$lib/components/staff/PayPostingsPanel.svelte';
	import PayReportPanel from '$lib/components/staff/PayReportPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { fileFiguresPanelTitle, payPeriodInWords, payTitle } from '$lib/components/staff/payWords';
	import { staffTitle } from '$lib/components/staff/staffWords';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { PayLine } from '$lib/data/staff/pay/payFigures';
	import type { PayReport } from '$lib/data/staff/pay/payPeriod';
	import type { PayPosting } from '$lib/server/staff/payBooks/postedPay';

	let { data, form } = $props();

	const { staffOrganisation: organisation, period, people, register, postings } = $derived(data);
	const registerHref = $derived(`/organisations/${organisation.id}/staff`);
	const payHref = $derived(`${registerHref}/pay`);
	const crumbs = $derived([...organisationCrumbsFor(organisation), { label: staffTitle, href: registerHref }, { label: payTitle, href: payHref }]);
	const latest = $derived(period.versions.at(0));
	const latestId = $derived(latest?.id);
	const refusal = $derived(form?.leaveRefusal ?? '');
	const isApproved = $derived(period.versions.some((version) => version.approvedAt !== null));
	const newestApproved = $derived(period.versions.find((version) => version.approvedAt !== null));
	const canPost = $derived(newestApproved !== undefined && !postings.some((posting) => posting.versionId === newestApproved.id));
	const versionNumbers = $derived(new Map(period.versions.map((version) => [version.id, version.versionNumber])));
	const versionNumberOf = (posting: PayPosting) => versionNumbers.get(posting.versionId);
	const booksRefusal = $derived(form !== null && form !== undefined && 'booksRefusal' in form ? String(form.booksRefusal) : '');
	const names = $derived(new Map(register.map((member) => [member.id, member.fullName])));
	const nameOf = (line: PayLine) => names.get(line.staffMemberId) ?? line.staffMemberId;
	const reportHref = (report: PayReport) => `${payHref}/${period.id}/reports/${report.id}`;
</script>

<svelte:head>
	<title>{payPeriodInWords(period)} — {payTitle} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={payPeriodInWords(period)} />

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	{#if latest === undefined}
		<p class="text-sm">No figures are filed for this period yet. File them below from the payroll report.</p>
	{/if}
	{#each period.versions as version (version.id)}
		{@const isLatest = version.id === latestId}
		<PayVersionPanel {version} {nameOf} canApprove={isLatest} refusal={isLatest ? refusal : ''} />
	{/each}
	<PayPostingsPanel {postings} {versionNumberOf} {canPost} refusal={booksRefusal} />
	<TellPayslipsPanel {isApproved} refusal={isApproved ? refusal : ''} />
	<PayReportPanel reports={period.reports} {reportHref} />
	<DashboardPanel title={fileFiguresPanelTitle} isPadded errorMessage={latest === undefined ? refusal : ''}>
		<FilePayFiguresForm {people} lastFiled={latest?.lines ?? []} />
	</DashboardPanel>
</div>
