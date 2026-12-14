<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import CisContractorForm from '$lib/components/books/CisContractorForm.svelte';
	import CisReturnMonthsTable from '$lib/components/books/CisReturnMonthsTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { booksCisReturnPathOf } from '$lib/data/books/page/booksPaths';

	let { data, form } = $props();

	const cisTitle = framePageLabels.cisReturns;
	const { booksOrganisation, contractor, months } = $derived(data);
	const returnHrefOf = (taxMonth: string) => booksCisReturnPathOf(booksOrganisation.id, taxMonth);
	const pressMessage = $derived(form?.pressMessage);
</script>

<svelte:head>
	<title>{cisTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={cisTitle}>
	<p class="text-sm text-ink-subtle">
		{booksOrganisation.name}'s CIS300 for each tax month, the 6th to the 5th, worked from the subcontractors' bills paid with CIS
		taken. Each is due with HMRC by the 19th, nil returns too; filing it with HMRC is done outside these books for now.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Tax months">
		<CisReturnMonthsTable {months} hrefOf={returnHrefOf} />
	</DashboardPanel>
	<DashboardPanel title="Your CIS references">
		<CisContractorForm {contractor} />
	</DashboardPanel>
</div>
