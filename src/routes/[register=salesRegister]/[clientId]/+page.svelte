<script lang="ts">
	import NetworkSection from '$lib/components/network/NetworkSection.svelte';
	import CapturesSection from '$lib/components/captures/CapturesSection.svelte';
	import ClientObservations from '$lib/components/clients/ClientObservations.svelte';
	import CompanyJobAdverts from '$lib/components/clients/CompanyJobAdverts.svelte';
	import ClientHeader from '$lib/components/clients/ClientHeader.svelte';
	import ClientEventLedger from '$lib/components/clients/ClientEventLedger.svelte';
	import ClientGroupSection from '$lib/components/clients/ClientGroupSection.svelte';
	import ClientPeopleSection from '$lib/components/clients/ClientPeopleSection.svelte';
	import ClientDeletion from '$lib/components/clients/ClientDeletion.svelte';
	import ClientContinuityCopySection from '$lib/components/clients/ClientContinuityCopySection.svelte';
	import LeadConversationsSection from '$lib/components/clients/conversations/LeadConversationsSection.svelte';
	import PreOnboardingSection from '$lib/components/clients/PreOnboardingSection.svelte';
	import LeadFirstTermsSection from '$lib/components/clients/firstTerms/LeadFirstTermsSection.svelte';
	import LeadNoSection from '$lib/components/clients/leadNo/LeadNoSection.svelte';
	import FiledEmailsSection from '$lib/components/clients/emails/FiledEmailsSection.svelte';
	import CompanyProfileForm from '$lib/components/clients/CompanyProfileForm.svelte';
	import LeadTabs from '$lib/components/clients/leadTabs/LeadTabs.svelte';
	import OpenLeadOrganisationButton from '$lib/components/clients/leadTabs/OpenLeadOrganisationButton.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import ClientProjectsSection from '$lib/components/clients/ClientProjectsSection.svelte';
	import ClientSupportSection from '$lib/components/clients/ClientSupportSection.svelte';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { leadTabKeys } from '$lib/components/clients/leadTabs/leadTabs';

	let { data, form } = $props();

	const { client, parent, projects, supportTasks } = $derived(data);

	const researchAgainHref = $derived(
		`/clients/research?clientId=${client.id}&query=${encodeURIComponent(client.website || client.name)}`
	);
</script>

<svelte:head>
	<title>{client.name} — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
	<div class="flex flex-col gap-4">
		<ClientHeader {client} {parent} approval={data.approval} premises={data.premises} figures={data.figures} standing={data.standing} staffMembers={data.staffMembers} />
		<LeadTabs company={client} shownTab={leadTabKeys.overview} />
	</div>
	<FormOutcomeNote message={form?.message} />

	<section class="flex flex-col gap-4">
		<div class="flex items-center justify-between gap-4">
			<h2 class="font-display text-xl">Company profile</h2>
			<div class="flex flex-wrap gap-2">
				{#if data.organisationId === null}
					<OpenLeadOrganisationButton action="?/openOrganisation" />
				{/if}
				<a href={researchAgainHref} class={quietButtonClasses}>Ask your Claude to research</a>
			</div>
		</div>
		<CompanyJobAdverts company={{ name: client.name, place: client.address, clientId: client.id }} adverts={data.jobAdverts} />
		<CompanyProfileForm {client} />
	</section>

	<ClientPeopleSection people={data.people} canImportOfficers={data.canImportOfficers} />

	<NetworkSection connections={data.connections} subjectId={client.id} />

	<CapturesSection captures={data.captures} />

	<LeadConversationsSection conversations={data.conversations} people={data.people} staffMembers={data.staffMembers} viewerId={data.viewerId} />

	<PreOnboardingSection invitations={data.preOnboarding} />

	<LeadFirstTermsSection stage={client.stage} links={data.firstTermsLinks} />

	<LeadNoSection stage={client.stage} reading={data.leadNo} today={data.today} />

	<FiledEmailsSection emails={data.emails} />

	<ClientGroupSection
		{client}
		{parent}
		children={data.children}
		parents={data.parents}
	/>

	<ClientProjectsSection {projects} unassignedProjects={data.unassignedProjects} />

	<ClientContinuityCopySection continuityCopy={client.continuityCopy} />

	<ClientSupportSection {supportTasks} />

	<section class="flex flex-col gap-4">
		<h2 class="font-display text-xl">History</h2>
		<ClientObservations observations={data.observations} />
		<ClientEventLedger events={data.events} />
	</section>

	<ClientDeletion {client} />
</div>
