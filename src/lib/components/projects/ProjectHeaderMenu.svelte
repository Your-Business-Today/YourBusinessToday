<script lang="ts">
	import ActionsMenu, { menuItemClasses } from '$lib/components/site/ActionsMenu.svelte';
	import { enhance } from '$app/forms';
	import { projectHref, projectSegments } from './projectAddresses';
	import type { Project } from '$lib/server/projects/projectRecord';

	let {
		project,
		canMakeTypeReference = false,
		onEdit
	}: { project: Project; canMakeTypeReference?: boolean; onEdit: () => void } = $props();

	let isOpen = $state(false);

	function chooseEdit() {
		isOpen = false;
		onEdit();
	}
</script>

<ActionsMenu subjectName={project.name} menuWidthClass="w-56" bind:isOpen>
	<button type="button" role="menuitem" onclick={chooseEdit} class={menuItemClasses}>Edit…</button>
	{#if canMakeTypeReference}
		<form method="POST" action="?/makeTypeReference" use:enhance onsubmit={() => (isOpen = false)}>
			<button type="submit" role="menuitem" class={menuItemClasses}>Make the reference of its type</button>
		</form>
	{/if}
	<a role="menuitem" href={projectHref(project.id, projectSegments.deleted)} class={menuItemClasses}>Deleted tasks</a>
</ActionsMenu>
