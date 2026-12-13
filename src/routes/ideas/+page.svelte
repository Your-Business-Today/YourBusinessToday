<script lang="ts">
	import { untrack } from 'svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import IdeaCategoryChips from '$lib/components/ideas/IdeaCategoryChips.svelte';
	import IdeaDialogBoxes from '$lib/components/ideas/IdeaDialogBoxes.svelte';
	import IdeasPageHeader from '$lib/components/ideas/IdeasPageHeader.svelte';
	import IdeasTable from '$lib/components/ideas/IdeasTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { IdeaDialogs, ideaDialogKinds } from '$lib/client/ideaDialogs.svelte';
	import { ideasTitle, noIdeasInCategory, noIdeasYet } from '$lib/components/ideas/ideaWords';
	import type { IdeaCategory } from '$lib/data/ideas/ideaRules';

	let { data, form } = $props();

	let chosenCategory = $state<IdeaCategory | null>(null);

	const dialogs = new IdeaDialogs();
	const shownIdeas = $derived(data.ideas.filter((idea) => chosenCategory === null || idea.category === chosenCategory));
	const emptyMessage = $derived(chosenCategory === null ? noIdeasYet : noIdeasInCategory);

	untrack(() => {
		if (data.projectToMoveId !== null) dialogs.show(ideaDialogKinds.move);
	});
</script>

<svelte:head>
	<title>{ideasTitle} — Your Business Today</title>
</svelte:head>

<IdeasPageHeader onNewIdea={() => dialogs.show(ideaDialogKinds.add)} onMoveProject={() => dialogs.show(ideaDialogKinds.move)} />

<div class={workspaceBodyClasses}>
	<FormOutcomeNote message={form?.message} />
	<IdeaCategoryChips ideas={data.ideas} bind:chosenCategory />
	<DashboardPanel title={ideasTitle} count={shownIdeas.length}>
		<IdeasTable ideas={shownIdeas} shownCategory={chosenCategory} {emptyMessage} onChoose={(kind, idea) => dialogs.show(kind, idea)} />
	</DashboardPanel>
</div>

<IdeaDialogBoxes {dialogs} projectsOnHold={data.projectsOnHold} projectToMoveId={data.projectToMoveId} />
