<script lang="ts">
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SalesSkillPanel from '$lib/components/salesSkills/SalesSkillPanel.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Skills — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<PageTitle>Skills</PageTitle>
		<p class="text-ink-muted">
			The writing instructions every approach email is drafted to. A saved change applies to the next email drafted; drafts
			already at Ready to send keep their words until redrafted. Every save is kept, so an earlier wording can be put back.
			Directors can do the same through their Claude. The style check that refuses a draft stays as it is whatever the
			wording says.
		</p>
	</div>
	<FormOutcomeNote message={form?.message} />
	{#each data.skills as skill (skill.key)}
		<SalesSkillPanel {skill} />
	{/each}
</div>
