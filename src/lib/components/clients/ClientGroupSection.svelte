<script lang="ts">
	import { companyPagePath } from '$lib/data/salesRegisters';
	import GroupUnderForm from './GroupUnderForm.svelte';
	import StagePill from './StagePill.svelte';
	import type { Client } from '$lib/server/clients/clientRecord';
	import type { GroupParent } from '$lib/server/clients/listGroupParents';

	let {
		client,
		parent,
		children,
		parents
	}: { client: Client; parent: Client | null; children: Client[]; parents: GroupParent[] } = $props();

	const otherParents = $derived(parents.filter((candidate) => candidate.id !== client.id));
</script>

<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">Group</h2>
	{#if children.length > 0}
		<ul class="divide-y divide-line rounded-md border border-line">
			{#each children as child (child.id)}
				<li class="flex flex-wrap items-center justify-between gap-4 px-5 py-3">
					<a href={companyPagePath(child)} class="font-display hover:text-negative">{child.name}</a>
					<StagePill stage={child.stage} />
				</li>
			{/each}
		</ul>
	{/if}
	{#if children.length === 0 && parent === null}
		<p class="text-sm text-ink-subtle">Stands alone. Put it under a parent to work a group as one client.</p>
		<GroupUnderForm clientId={client.id} parents={otherParents} />
	{/if}
	{#if children.length === 0 && parent !== null}
		<p class="text-sm text-ink-subtle">
			One of the companies under <a href={companyPagePath(parent)} class="text-ink hover:text-negative">{parent.name}</a>.
		</p>
	{/if}
</section>
