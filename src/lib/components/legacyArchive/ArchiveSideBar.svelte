<script lang="ts">
	import type { ArchiveNavigationFolder } from '$lib/legacyArchives/jbb/jbbArchiveNavigation';
	import ArchiveSideBarFolder from './ArchiveSideBarFolder.svelte';
	import { archiveLinkClasses, archiveLinkTone } from './archiveSideBarStyles';

	let { folders, homeHref, isHome }: { folders: ArchiveNavigationFolder[]; homeHref: string; isHome: boolean } = $props();
</script>

<nav aria-label="The archive's pages" class="flex flex-col gap-4 py-4">
	<a href={homeHref} aria-current={isHome ? 'page' : undefined} class="{archiveLinkClasses} {archiveLinkTone(isHome)}">Home</a>
	{#each folders as folder (folder.label)}
		<ArchiveSideBarFolder {folder} />
	{/each}
</nav>
