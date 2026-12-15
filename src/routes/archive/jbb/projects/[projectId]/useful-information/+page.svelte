<script lang="ts">
	import UsefulInformationNotes from '$lib/components/legacyArchive/jbbActivity/UsefulInformationNotes.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, notes } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} useful information — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: useful information</PageTitle>
	<p class="text-sm text-ink-subtle">Internal notes for this project — door codes, key safes, access arrangements, anything the office needs to hand. Never visible to clients, architects or subcontractors. Site credentials were not exported.</p>
	<UsefulInformationNotes {notes} />
</div>
