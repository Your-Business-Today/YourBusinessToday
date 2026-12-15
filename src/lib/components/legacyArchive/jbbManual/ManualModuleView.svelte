<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ManualAcknowledgementsTable from './ManualAcknowledgementsTable.svelte';
	import ManualVersionsTable from './ManualVersionsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ProseText from '$lib/components/site/ProseText.svelte';
	import type { ManualModulePage } from '$lib/server/legacyArchives/jbb/manual/manualPages';
	import { isBeingRevised, manualModuleFactsOf, workingTextTitleOf } from '$lib/legacyArchives/jbb/manual/manualModuleFacts';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { manualHref } from '$lib/legacyArchives/jbb/manual/manualViews';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: ManualModulePage } = $props();

	const { module } = $derived(page);
	const sectionHeadingClasses = 'px-6 pt-4 text-base font-semibold text-ink';
</script>

<svelte:head>
	<title>{module.code} {module.title} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={manualHref} class="text-sm text-ink-subtle hover:text-ink">← Site manual</a>
	<p class="font-mono text-sm text-ink-subtle">{module.code}</p>
	<PageTitle size="compact">{module.title}</PageTitle>
	{#if module.purpose !== ''}<p class="text-sm text-ink-subtle">{module.purpose}</p>{/if}
	<div><Badge label={module.statusLabel} tone={module.statusTone} /></div>
	<DashboardPanel>
		<h2 class={sectionHeadingClasses}>Controls</h2>
		<ArchivedLabelledList items={manualModuleFactsOf(module)} />
	</DashboardPanel>
	<DashboardPanel>
		<h2 class={sectionHeadingClasses}>{workingTextTitleOf(module)}</h2>
		<ProseText text={module.body} class="px-6 py-4" />
	</DashboardPanel>
	{#if isBeingRevised(module)}
		<DashboardPanel>
			<h2 class={sectionHeadingClasses}>What the site sees now — v{module.publishedVersion}</h2>
			<ProseText text={module.publishedBody} class="px-6 py-4" />
		</DashboardPanel>
	{/if}
	<DashboardPanel>
		<h2 class={sectionHeadingClasses}>Approved versions</h2>
		<ManualVersionsTable versions={page.versions} />
	</DashboardPanel>
	<DashboardPanel>
		<h2 class={sectionHeadingClasses}>Acknowledgements</h2>
		<ManualAcknowledgementsTable acknowledgements={page.acknowledgements} />
	</DashboardPanel>
</div>
