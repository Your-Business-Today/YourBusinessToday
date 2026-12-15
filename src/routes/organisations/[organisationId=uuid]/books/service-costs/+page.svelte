<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import ServiceCostMonthForm from '$lib/components/books/ServiceCostMonthForm.svelte';
	import ServiceCostsTable from '$lib/components/books/ServiceCostsTable.svelte';
	import RecordServiceCostModal from '$lib/components/books/RecordServiceCostModal.svelte';
	import SetServicePayerModal from '$lib/components/books/SetServicePayerModal.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { describeMonth } from '$lib/data/books/monthKey';
	import type { ServiceKey } from '$lib/data/books/serviceCosts/registerServices';

	let { data, form } = $props();

	const serviceCostsTitle = framePageLabels.serviceCosts;
	const { register, booksOrganisation } = $derived(data);
	const monthName = $derived(describeMonth(register.month));
	const pressMessage = $derived(form?.pressMessage);
	let isTyping = $state(false);
	let isSettingPayer = $state(false);
	let chosenService = $state<ServiceKey | null>(null);

	function setPayerFor(service: ServiceKey | null) {
		chosenService = service;
		isSettingPayer = true;
	}
</script>

<svelte:head>
	<title>{serviceCostsTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={serviceCostsTitle}>
	{#snippet actions()}
		<Button onclick={() => setPayerFor(null)}>Set who should pay</Button>
		<Button look="primary" onclick={() => (isTyping = true)}>Type in a bill</Button>
	{/snippet}
	<p class="text-sm text-ink-subtle">
		What each company paid for the services we run on in {monthName}: these books' own costs, and the bills read from each company's Xero or typed in.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel>
		<ServiceCostMonthForm month={register.month} />
		<ServiceCostsTable lines={register.lines} emptyMessage={`No bill from any service in ${monthName}.`} onsetpayer={setPayerFor} />
	</DashboardPanel>
</div>

<RecordServiceCostModal bind:isOpen={isTyping} companies={register.companies} />
<SetServicePayerModal bind:isOpen={isSettingPayer} companies={register.companies} {chosenService} />
