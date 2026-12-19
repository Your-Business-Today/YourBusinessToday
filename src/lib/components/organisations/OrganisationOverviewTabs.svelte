<script lang="ts">
	import OrganisationBillingPanel from './billing/OrganisationBillingPanel.svelte';
	import OrganisationDetailsPanel from './OrganisationDetailsPanel.svelte';
	import OrganisationDataPanel from './OrganisationDataPanel.svelte';
	import OrganisationDirectorsPanel from './OrganisationDirectorsPanel.svelte';
	import OrganisationModulesPanel from './OrganisationModulesPanel.svelte';
	import OrganisationPeoplePanel from './OrganisationPeoplePanel.svelte';
	import ReceptionistMinutesPanel from './minutes/ReceptionistMinutesPanel.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { organisationOverviewTabs, organisationOverviewTabsFor } from './organisationOverviewTabs';
	import type { BoardroomDirector } from '$lib/data/boardroomDirector';
	import type { OrganisationConnector } from '$lib/data/organisationConnectors';
	import type { Organisation } from '$lib/server/organisations/organisationRecord';
	import type { OrganisationMember } from '$lib/server/organisations/organisationMemberRecord';
	import type { OrganisationExportRecord } from '$lib/server/organisationExport/organisationExportRecord';
	import type { OrganisationModule } from '$lib/data/organisationModules';
	import { billingScheduleCountOf, type OrganisationBilling } from '$lib/data/books/organisationBilling';
	import type { OrganisationServiceEnding } from '$lib/data/serviceEnding/organisationServiceEnding';
	import type { AccountClosureConfirmation } from '$lib/data/accountClosure/accountClosureConfirmation';
	import type { BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';
	import type { ReceptionistMinutes } from '$lib/data/receptionistMinutes/receptionistMinutes';

	let {
		organisation,
		connectorAddress,
		connectorsFound,
		members,
		accountClosures = [],
		modules,
		directors,
		billing,
		serviceEnding = null,
		receptionistMinutes = null,
		exports,
		exportRun = null,
		exportLinks,
		canManage,
		isStaff
	}: {
		organisation: Organisation;
		connectorAddress: string;
		connectorsFound: OrganisationConnector[];
		members: OrganisationMember[];
		accountClosures?: AccountClosureConfirmation[];
		modules: OrganisationModule[];
		directors: BoardroomDirector[];
		billing: OrganisationBilling | null;
		serviceEnding?: OrganisationServiceEnding | null;
		receptionistMinutes?: ReceptionistMinutes | null;
		exports: OrganisationExportRecord[] | null;
		exportRun?: BackgroundRun | null;
		exportLinks: string[];
		canManage: boolean;
		isStaff: boolean;
	} = $props();

	let selectedTab = $state<string>(organisationOverviewTabs.people);

	const hasBoardroom = $derived(modules.includes('boardroom'));
	const tabs = $derived(
		organisationOverviewTabsFor({
			memberCount: members.length,
			switchedOnModuleCount: modules.length,
			hasModulesTab: isStaff || modules.length > 0,
			directorCount: hasBoardroom ? directors.length : null,
			billingScheduleCount: billingScheduleCountOf(billing),
			hasMinutesTab: receptionistMinutes !== null,
			exportCount: exports?.length ?? null
		})
	);
	const shownTab = $derived(tabs.some((tab) => tab.key === selectedTab) ? selectedTab : organisationOverviewTabs.people);
</script>

<nav aria-label={`${organisation.name} overview`}>
	<TabStrip {tabs} bind:selectedKey={selectedTab} />
</nav>

{#if shownTab === organisationOverviewTabs.people}
	<OrganisationPeoplePanel {organisation} {members} {accountClosures} {canManage} />
{:else if shownTab === organisationOverviewTabs.details}
	<OrganisationDetailsPanel {organisation} {connectorAddress} {connectorsFound} {canManage} />
{:else if shownTab === organisationOverviewTabs.modules}
	<OrganisationModulesPanel {modules} canSwitch={isStaff} />
{:else if shownTab === organisationOverviewTabs.directors}
	<OrganisationDirectorsPanel {directors} {members} canName={isStaff} />
{:else if shownTab === organisationOverviewTabs.billing && billing !== null}
	<OrganisationBillingPanel {billing} {serviceEnding} />
{:else if shownTab === organisationOverviewTabs.minutes && receptionistMinutes !== null}
	<ReceptionistMinutesPanel minutes={receptionistMinutes} canBuy={canManage} canAssign={isStaff} />
{:else if shownTab === organisationOverviewTabs.data && exports !== null}
	<OrganisationDataPanel organisationId={organisation.id} organisationName={organisation.name} {exports} {exportRun} {members} {exportLinks} />
{/if}
