<script lang="ts">
	import ActionsMenu, { menuItemClasses } from '$lib/components/site/ActionsMenu.svelte';

	let {
		projectName,
		onEdit,
		onDelete
	}: { projectName: string; onEdit: () => void; onDelete: () => void } = $props();

	let isOpen = $state(false);

	function choose(menuAction: () => void) {
		isOpen = false;
		menuAction();
	}
</script>

<ActionsMenu subjectName={projectName} menuWidthClass="w-44" isCompact bind:isOpen>
	<button type="button" role="menuitem" onclick={() => choose(onEdit)} class={menuItemClasses}>
		Edit…
	</button>
	<button
		type="button"
		role="menuitem"
		onclick={() => choose(onDelete)}
		class="w-full rounded px-3 py-2 text-left font-display text-sm text-negative
			transition hover:bg-negative-ground hover:text-negative"
	>
		Delete…
	</button>
</ActionsMenu>
