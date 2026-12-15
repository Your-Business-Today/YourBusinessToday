<script lang="ts">
	import BoqLinesTable from '$lib/components/legacyArchive/jbbStock/BoqLinesTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, lines } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} bill of quantities — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: bill of quantities</PageTitle>
	<p class="text-sm text-ink-subtle">What the job needed, as the portal priced it line by line.</p>
	<BoqLinesTable {lines} />
</div>
