<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import PayFiguresTable from '$lib/components/staff/PayFiguresTable.svelte';
	import PayslipFilePanel from '$lib/components/staff/PayslipFilePanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { payPeriodInWords } from '$lib/components/staff/payWords';
	import { approvalInWords, payslipsTitle } from '$lib/components/staff/payslipWords';
	import { staffTitle } from '$lib/components/staff/staffWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { employerFigures, paidFigures } from '$lib/data/staff/pay/payRules';

	let { data, form } = $props();

	const { staffOrganisation: organisation, member, payslip, canKeepFiles } = $derived(data);
	const registerHref = $derived(`/organisations/${organisation.id}/staff`);
	const recordHref = $derived(`${registerHref}/${member.id}`);
	const payslipsHref = $derived(`${recordHref}/payslips`);
	const crumbs = $derived([
		...organisationCrumbsFor(organisation),
		{ label: staffTitle, href: registerHref },
		{ label: member.fullName, href: recordHref },
		{ label: payslipsTitle, href: payslipsHref }
	]);
	const heading = $derived(payPeriodInWords(payslip.period));
	const lines = $derived([payslip.line]);
	const nameOf = () => member.fullName;
</script>

<svelte:head>
	<title>{heading} — {payslipsTitle} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={heading}>
	<p class="text-sm text-ink-subtle">{approvalInWords(payslip)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	<DashboardPanel title="Pay and deductions">
		<PayFiguresTable {lines} figures={paidFigures} {nameOf} label={`${heading}: pay and deductions`} />
	</DashboardPanel>
	<DashboardPanel title="What the company paid on top">
		<PayFiguresTable {lines} figures={employerFigures} {nameOf} label={`${heading}: employer costs`} />
	</DashboardPanel>
	<PayslipFilePanel file={payslip.file} fileHref={`${payslipsHref}/${payslip.payPeriodId}/file`} canKeep={canKeepFiles} />
</div>
