<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import HsAuditSectionTable from './HsAuditSectionTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { HsAuditPage } from '$lib/server/legacyArchives/jbb/hs/hsAuditPage';
	import { hsAuditFactsOf, hsAuditWritingOf } from '$lib/legacyArchives/jbb/hs/hsAuditFacts';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { scorePillOf } from '$lib/legacyArchives/jbb/hs/hsAudits';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: HsAuditPage } = $props();

	const { audit, project } = $derived(page);
	const { rating } = $derived(audit);
	const scoreTone = $derived(rating === null ? 'neutral' : rating.tone);
</script>

<svelte:head>
	<title>{audit.reference}: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={page.hsHref} class="text-sm text-ink-subtle hover:text-ink">← H&S</a>
	<p class="text-sm text-ink-subtle">H&S site audit · {project.name}</p>
	<PageTitle size="compact">{audit.reference} · {audit.typeName} audit</PageTitle>
	<div class="flex flex-wrap items-center gap-2">
		<Badge label={audit.statusName} tone={audit.statusTone} />
		<Badge label={scorePillOf(audit)} tone={scoreTone} />
	</div>
	<DashboardPanel>
		<ArchivedLabelledList items={hsAuditFactsOf(audit)} />
		<ArchivedLabelledList items={hsAuditWritingOf(audit)} />
	</DashboardPanel>
	{#each page.sections as section (section.section)}
		<DashboardPanel>
			<h2 class="px-6 pt-4 text-base font-semibold text-ink">{section.title}</h2>
			<HsAuditSectionTable {section} />
		</DashboardPanel>
	{/each}
</div>
