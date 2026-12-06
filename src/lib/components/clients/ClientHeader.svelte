<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import ClientBroughtInByForm from './ClientBroughtInByForm.svelte';
	import ClientPremises from './ClientPremises.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { clientStageLabels } from '$lib/data/clientLifecycle';
	import { describeFiledFigures, type FiledFigures } from '$lib/data/filedFigures';
	import { leadSourceLabels } from '$lib/data/leadSources';
	import { companyPagePath, registerOfStage } from '$lib/data/salesRegisters';
	import type { Client } from '$lib/server/clients/clientRecord';
	import type { Premises } from '$lib/server/premises/premisesRecord';
	import type { StaffMember } from '$lib/server/projects/getStaffDirectory';

	let {
		client,
		parent,
		approval = '',
		premises,
		figures = null,
		standing = '',
		staffMembers
	}: { client: Client; parent: Client | null; approval?: string; premises: Premises[]; figures?: FiledFigures | null; standing?: string; staffMembers: StaffMember[] } = $props();

	const register = $derived(registerOfStage(client.stage));
</script>

<div class="flex flex-col gap-2">
	<a href={register.path} class="inline-flex items-center gap-1 font-display text-sm text-ink-subtle hover:text-ink"><LineIcon kind="arrowLeft" class="h-4 w-4 shrink-0" />{register.title}</a>
	<PageTitle>{client.name}</PageTitle>
	<p class="text-ink-muted">
		{clientStageLabels[client.stage]} · {leadSourceLabels[client.leadSource]}
		{#if parent !== null}
			· Part of <a href={companyPagePath(parent)} class="hover:text-negative">{parent.name}</a>
		{/if}
		{#if client.website !== ''}
			· <a href={client.website} class="hover:text-negative">{client.website}</a>
		{/if}
	</p>
	{#if approval !== ''}
		<p class="text-sm text-ink-subtle">{approval}</p>
	{/if}
	<ClientPremises {premises} website={client.website} />
	<ClientBroughtInByForm ownerId={client.ownerId} {staffMembers} />
	{#if standing !== ''}
		<p class="text-sm text-ink-subtle">{standing}</p>
	{:else if figures !== null}
		<a href={figures.sourceUrl} target="_blank" rel="noreferrer" class="text-sm text-ink-subtle hover:text-negative">{describeFiledFigures(figures)}</a>
	{/if}
</div>
