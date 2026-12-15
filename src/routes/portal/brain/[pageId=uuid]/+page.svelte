<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import BusinessBrainPageText from '$lib/components/businessBrain/BusinessBrainPageText.svelte';
	import BusinessBrainSourcePanel from '$lib/components/businessBrain/BusinessBrainSourcePanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { businessBrainPartNames } from '$lib/data/businessBrainRules';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { pageAsShown } from '$lib/components/businessBrain/businessBrainPageShown';
	import { partBadgeTones } from '$lib/components/businessBrain/businessBrainIndex';
	import { portalBrainPagePath, portalBrainPath, portalHomePath } from '$lib/portal/portalPaths';
	import { portalBrainWords } from '$lib/components/portal/leadView/portalBrainWords';

	let { data } = $props();

	const { visitor, brainPage } = $derived(data);
	const words = $derived(portalBrainWords(visitor.organisationName));
	const crumbs = $derived([{ label: visitor.organisationName, href: portalHomePath }, { label: words.title, href: portalBrainPath }]);
	const shown = $derived(pageAsShown(brainPage, null));
</script>

<svelte:head>
	<title>{shown.title} — {words.title} — Client portal</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={shown.title}>
	{#snippet badge()}
		<Badge label={businessBrainPartNames[brainPage.partKind]} tone={partBadgeTones[brainPage.partKind]} />
	{/snippet}
	<p class="text-sm text-ink-muted">{shown.summary}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class={dashboardGridClasses}>
		<div class="flex min-w-0 flex-col gap-4">
			<BusinessBrainPageText {shown} currentHref={portalBrainPagePath(brainPage.pageId)} />
		</div>
		<aside class="flex min-w-0 flex-col gap-4">
			<BusinessBrainSourcePanel source={shown.source} />
		</aside>
	</div>
</div>
