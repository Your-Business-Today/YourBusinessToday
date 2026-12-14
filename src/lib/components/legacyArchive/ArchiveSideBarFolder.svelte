<script lang="ts">
	import NavGroupHeading from '$lib/components/site/NavGroupHeading.svelte';
	import type { ArchiveNavigationFolder } from '$lib/legacyArchives/jbb/jbbArchiveNavigation';
	import { archiveLinkClasses, archiveLinkTone } from './archiveSideBarStyles';

	let { folder }: { folder: ArchiveNavigationFolder } = $props();
</script>

<div>
	<NavGroupHeading label={folder.label} />
	<ul class="flex flex-col">
		{#each folder.links as link (link.href)}
			<li>
				<a href={link.href} aria-current={link.isCurrent ? 'page' : undefined} class="{archiveLinkClasses} {archiveLinkTone(link.isCurrent)}">
					{link.label}
				</a>
			</li>
		{/each}
	</ul>
</div>
