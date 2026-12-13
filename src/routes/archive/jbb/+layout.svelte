<script lang="ts">
	import { page } from '$app/state';
	import ArchiveHeader from '$lib/components/legacyArchive/ArchiveHeader.svelte';
	import ArchiveSideBar from '$lib/components/legacyArchive/ArchiveSideBar.svelte';
	import { archiveNavigationFor } from '$lib/legacyArchives/jbb/jbbArchiveNavigation';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';

	let { children, data } = $props();

	const url = $derived(page.url);
	const folders = $derived(archiveNavigationFor(url.pathname));
	const isHome = $derived(url.pathname === jbbArchiveSite.homePath);
</script>

<div class="flex min-h-screen flex-col bg-page">
	<ArchiveHeader portalName={jbbArchiveSite.portalName} homeHref={jbbArchiveSite.homePath} signedInAs={data.signedInAs} />
	<div class="flex flex-1 flex-col lg:flex-row">
		<details class="border-b border-line bg-surface px-4 lg:hidden">
			<summary class="cursor-pointer py-3 text-sm font-semibold text-ink">The archive's pages</summary>
			<ArchiveSideBar {folders} homeHref={jbbArchiveSite.homePath} {isHome} />
		</details>
		<aside class="hidden w-64 shrink-0 overflow-y-auto border-r border-line bg-surface px-2 lg:block">
			<ArchiveSideBar {folders} homeHref={jbbArchiveSite.homePath} {isHome} />
		</aside>
		<main class="flex min-w-0 flex-1 flex-col">{@render children()}</main>
	</div>
</div>
