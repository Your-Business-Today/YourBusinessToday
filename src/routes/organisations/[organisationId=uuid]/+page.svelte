<script lang="ts">
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import OrganisationOverviewTabs from '$lib/components/organisations/OrganisationOverviewTabs.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { briefPageAddress, briefPages } from '$lib/data/morningBrief/briefAddresses';
	import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
	import { headerButtonClasses, headerDangerButtonClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { organisation } = $derived(data);

	let isDeleteModalOpen = $state(false);
</script>

<svelte:head>
	<title>{organisation.name} — Organisations — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={organisation.name}>
	{#snippet actions()}
		<a href={briefPageAddress(organisation.id, briefPages.brief)} class={headerButtonClasses}>{briefHeadings.title}</a>
		{#if data.isStaff}
			<button type="button" onclick={() => (isDeleteModalOpen = true)} class={headerDangerButtonClasses}>
				Delete
			</button>
		{/if}
	{/snippet}
	<p class="text-sm text-ink-subtle">Everyone on {organisation.name} is on every project under it.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FormOutcomeNote message={form?.message} />
	<OrganisationOverviewTabs
		{organisation}
		connectorAddress={data.connectorAddress}
		connectorsFound={data.connectorsFound}
		members={data.members}
		accountClosures={data.accountClosures ?? []}
		receptionistMinutes={data.receptionistMinutes}
		modules={data.modules}
		directors={data.directors}
		billing={data.billing}
		serviceEnding={data.serviceEnding}
		exports={data.exports}
		exportRun={data.exportRun}
		exportLinks={form?.exportLinks ?? []}
		canManage={data.canManage}
		isStaff={data.isStaff}
	/>
</div>

<DangerConfirmModal
	title="Delete organisation"
	description={`This deletes “${organisation.name}” and the access it gave people. Its projects stay, under no organisation. This cannot be undone.`}
	action="?/deleteOrganisation"
	fields={{}}
	submitLabel="Delete organisation"
	confirmWord={organisation.name}
	bind:isOpen={isDeleteModalOpen}
/>
