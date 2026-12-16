<script lang="ts">
	import PortalProvidersForm from '$lib/components/admin/PortalProvidersForm.svelte';
	import PortalProvidersList from '$lib/components/admin/PortalProvidersList.svelte';
	import TrustFactForm from '$lib/components/admin/TrustFactForm.svelte';
	import TrustFactList from '$lib/components/admin/TrustFactList.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';

	let { data, form } = $props();

	const facts = $derived(data.facts);
	const portals = $derived(data.portals);
</script>

<svelte:head>
	<title>Trust and security facts — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/admin" class="font-display text-xs text-ink-subtle underline transition hover:text-ink">Admin</a>
		<PageTitle>Trust and security facts</PageTitle>
		<p class="text-ink-muted">
			The facts the <a href="/security" class="underline">trust and security page</a> reads from our records, each with the
			day it was last checked. A fact past its lapse date comes off the page, and whoever recorded it gets a to-do to check
			it again.
		</p>
	</div>
	<FormOutcomeNote message={form?.message} />
	<DashboardPanel title="Recorded" count={`${facts.length} of ${data.factCount}`}>
		<TrustFactList {facts} />
	</DashboardPanel>
	<DashboardPanel title="Record a fact" isPadded>
		<TrustFactForm />
	</DashboardPanel>
	<DashboardPanel title="Each portal's own providers" count={`${portals.length} portals`}>
		<PortalProvidersList {portals} />
	</DashboardPanel>
	{#if portals.length > 0}
		<DashboardPanel title="Record a portal's providers" isPadded>
			<PortalProvidersForm {portals} />
		</DashboardPanel>
	{/if}
</div>
