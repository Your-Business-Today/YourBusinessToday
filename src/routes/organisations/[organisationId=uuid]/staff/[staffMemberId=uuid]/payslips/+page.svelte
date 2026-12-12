<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PayslipsTable from '$lib/components/staff/PayslipsTable.svelte';
	import TaxFormsTable from '$lib/components/staff/TaxFormsTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { payslipsPanelTitle, payslipsTitle, taxFormsTitle } from '$lib/components/staff/payslipWords';
	import { staffTitle } from '$lib/components/staff/staffWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { Payslip } from '$lib/data/staff/payslips/payslip';
	import type { StaffDocument } from '$lib/data/staff/staffDocument';

	let { data } = $props();

	const { staffOrganisation: organisation, person } = $derived(data);
	const { member, payslips, taxForms } = $derived(person);
	const registerHref = $derived(`/organisations/${organisation.id}/staff`);
	const recordHref = $derived(`${registerHref}/${member.id}`);
	const crumbs = $derived([
		...organisationCrumbsFor(organisation),
		{ label: staffTitle, href: registerHref },
		{ label: member.fullName, href: recordHref }
	]);
	const payslipHref = (payslip: Payslip) => `${recordHref}/payslips/${payslip.payPeriodId}`;
	const formHref = (form: StaffDocument) => `${recordHref}/documents/${form.id}`;
</script>

<svelte:head>
	<title>{payslipsTitle} — {member.fullName} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={`${payslipsTitle}: ${member.fullName}`} />

<div class={workspaceBodyClasses}>
	<DashboardPanel title={payslipsPanelTitle} count={payslips.length}>
		<PayslipsTable {payslips} {payslipHref} />
	</DashboardPanel>
	<DashboardPanel title={taxFormsTitle} count={taxForms.length}>
		<TaxFormsTable forms={taxForms} {formHref} />
	</DashboardPanel>
</div>
