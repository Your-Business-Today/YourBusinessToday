<script lang="ts">
	import BrandFilesPanels from '$lib/components/brand/files/BrandFilesPanels.svelte';
	import BrandKitPanels from '$lib/components/brand/BrandKitPanels.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { brandPathOf } from '$lib/components/brand/brandKitPageWords';
	import { productBrandIntroOf } from '$lib/brand/products/productBrandWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, brandOrganisation: organisation, kit, summary, files } = $derived(data);
</script>

<svelte:head>
	<title>Brand — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project}>
	<p class="text-sm text-ink-muted">
		{productBrandIntroOf(organisation.name, project.name, summary)}
		<a class="font-medium hover:underline" href={brandPathOf(organisation.id)}>See {organisation.name}’s brand</a>
	</p>
</ProjectPageHeader>

<div class={workspaceBodyClasses}>
	<BrandFilesPanels {files} ownerName={project.name} fallbackName={organisation.name} />
	<BrandKitPanels {kit} />
</div>
