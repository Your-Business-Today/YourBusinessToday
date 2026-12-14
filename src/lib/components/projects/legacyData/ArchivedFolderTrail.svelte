<script lang="ts">
	import { archiveFolderHref, foldersAbove } from '$lib/legacyArchives/archiveFolderAddress';

	let { filesHref, container, folderPath }: { filesHref: string; container: string; folderPath: string } = $props();

	const trail = $derived(foldersAbove(folderPath));
</script>

<nav aria-label="Where this folder sits" class="flex flex-wrap items-center gap-2 text-sm">
	<a href={filesHref} class="text-action">Every container</a>
	{#if container !== ''}
		<span class="text-ink-faint">/</span>
		<a href={archiveFolderHref(filesHref, container, '')} class="text-action">{container}</a>
	{/if}
	{#each trail as folder (folder.folderPath)}
		<span class="text-ink-faint">/</span>
		<a href={archiveFolderHref(filesHref, container, folder.folderPath)} class="text-action">{folder.name}</a>
	{/each}
</nav>
