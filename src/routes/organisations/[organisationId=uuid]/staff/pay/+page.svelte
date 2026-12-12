<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import PayAccountsForm from '$lib/components/staff/PayAccountsForm.svelte';
	import OpenPayPeriodForm from '$lib/components/staff/OpenPayPeriodForm.svelte';
	import PayPeriodsTable from '$lib/components/staff/PayPeriodsTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { openPeriodPanelTitle, payIntroduction, payPeriodsPanelTitle, payTitle } from '$lib/components/staff/payWords';
	import { payAccountsIntroduction, payAccountsPanelTitle } from '$lib/components/staff/payBooksWords';
	import { staffTitle } from '$lib/components/staff/staffWords';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { PayPeriod } from '$lib/data/staff/pay/payPeriod';

	let { data, form } = $props();

	const { staffOrganisation: organisation, periods, accounts } = $derived(data);
	const registerHref = $derived(`/organisations/${organisation.id}/staff`);
	const crumbs = $derived([...organisationCrumbsFor(organisation), { label: staffTitle, href: registerHref }]);
	const periodHref = (period: PayPeriod) => `${registerHref}/pay/${period.id}`;
</script>

<svelte:head>
	<title>{payTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={payTitle}>
	<p class="text-sm text-ink-subtle">{payIntroduction}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={form?.message} />
	<DashboardPanel title={payPeriodsPanelTitle} count={periods.length}>
		<PayPeriodsTable {periods} {periodHref} />
	</DashboardPanel>
	<DashboardPanel title={openPeriodPanelTitle} isPadded errorMessage={form?.refusal ?? ''}>
		<OpenPayPeriodForm />
	</DashboardPanel>
	<DashboardPanel title={payAccountsPanelTitle} isPadded errorMessage={form?.accountsRefusal ?? ''}>
		<div class="flex flex-col gap-4">
			<p class="text-sm">{payAccountsIntroduction}</p>
			<PayAccountsForm {accounts} />
		</div>
	</DashboardPanel>
</div>
