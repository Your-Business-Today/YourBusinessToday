<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import type { UsefulInformationNote } from '$lib/legacyArchives/jbb/usefulInformation/usefulInformationNotes';

	let { notes }: { notes: UsefulInformationNote[] } = $props();
</script>

{#if notes.length === 0}
	<DashboardPanel><EmptyState message="No useful information on this project yet." /></DashboardPanel>
{:else}
	{#each notes as note (note.noteId)}
		<DashboardPanel title={note.title}>
			<p class="text-sm whitespace-pre-line">{note.body}</p>
			<p class="mt-2 text-xs text-ink-subtle">Added {note.added}{#if note.edited !== ''} · edited {note.edited}{/if}</p>
		</DashboardPanel>
	{/each}
{/if}
