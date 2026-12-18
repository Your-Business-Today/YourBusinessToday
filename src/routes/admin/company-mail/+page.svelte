<script lang="ts">
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import CompanyMailReceivedTable from '$lib/components/admin/CompanyMailReceivedTable.svelte';
	import { companyDetails } from '$lib/data/companyDetails';

	let { data } = $props();

	const received = $derived(data.received);
</script>

<svelte:head>
	<title>Company mail — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/admin" class="font-display text-xs text-ink-subtle underline transition hover:text-ink">Admin</a>
		<PageTitle>Company mail</PageTitle>
		<p class="text-ink-muted">
			The latest mail received at company addresses on {companyDetails.companyMailDomain}. Mail to a handle no company holds is
			held here in full, so nothing bounces; a company’s own mail shows only its address and when it came.
		</p>
	</div>
	<DashboardPanel title="Received" count={received.length}>
		<CompanyMailReceivedTable {received} />
	</DashboardPanel>
</div>
