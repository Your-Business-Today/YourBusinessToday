<script lang="ts">
	import BrandKitPanels from '$lib/components/brand/BrandKitPanels.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { brandPathOf } from '$lib/components/brand/brandKitPageWords';
	import { brandSwitchedOff, productBrandIntroOf } from '$lib/brand/products/productBrandWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, brand } = $derived(data);
</script>

<svelte:head>
	<title>Brand — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project}>
	{#if brand.isBrandOn}
		<p class="text-sm text-ink-muted">
			{productBrandIntroOf(brand.organisation.name, project.name, brand.summary)}
			<a class="font-medium hover:underline" href={brandPathOf(brand.organisation.id)}>See {brand.organisation.name}’s brand</a>
		</p>
	{:else}
		<p class="text-sm text-ink-muted">{brandSwitchedOff}</p>
	{/if}
</ProjectPageHeader>

{#if brand.isBrandOn}
	<div class={workspaceBodyClasses}>
		<BrandKitPanels kit={brand.kit} />
	</div>
{/if}
