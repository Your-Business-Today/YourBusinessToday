<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PaymentCertificatesTable from '$lib/components/legacyArchive/jbbValuations/PaymentCertificatesTable.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { certificateFilterKeyOf, certificateFilterTabsOf } from '$lib/legacyArchives/jbb/valuations/certificateFilter';
	import { registerSubtitleOf } from '$lib/legacyArchives/jbb/valuations/paymentCertificates';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, askedProject, certificates, groups, projects, fileIds } = $derived(data);
</script>

<svelte:head>
	<title>Payment certificates — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Payment certificates</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">{registerSubtitleOf(certificates)}</p>
		<TabStrip tabs={certificateFilterTabsOf(projects)} selectedKey={certificateFilterKeyOf(askedProject)} />
		{#each groups as group (group.key)}
			<DashboardPanel title={group.title}>
				<p class="text-sm text-ink-subtle">{group.summary}</p>
				<PaymentCertificatesTable label={group.title} certificates={group.certificates} {fileIds} />
			</DashboardPanel>
		{/each}
		{#if groups.length === 0}
			<DashboardPanel>
				<EmptyState title="No payment certificates yet" message="The portal kept no payment certificate here." />
			</DashboardPanel>
		{/if}
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the payment certificates the portal kept are listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
