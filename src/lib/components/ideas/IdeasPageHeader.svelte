<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { ideasPurpose, ideasTitle, moveProjectLabel, newIdeaLabel } from './ideaWords';

	let { onNewIdea, onMoveProject }: { onNewIdea: () => void; onMoveProject: () => void } = $props();
</script>

<WorkspaceHeader crumbs={[]} title={ideasTitle}>
	{#snippet actions()}
		<Button onclick={onMoveProject}>{moveProjectLabel}</Button>
		<Button look="primary" onclick={onNewIdea}>{newIdeaLabel}</Button>
	{/snippet}
	<p class="text-sm text-ink-subtle">{ideasPurpose}</p>
</WorkspaceHeader>
