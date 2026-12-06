<script lang="ts">
	import { companyPagePath } from '$lib/data/salesRegisters';
	import ClientRowActions from './ClientRowActions.svelte';
	import StagePill from './StagePill.svelte';
	import { leadSourceLabels } from '$lib/data/leadSources';
	import Badge from '$lib/components/site/Badge.svelte';
	import { isWebsitePitch, websitePitchLabel, type WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';
	import { pitchFilterLabels, pitchFilterOf, type PitchStanding } from '$lib/data/websitePitch/pitchSteps';
	import type { ClientSummary } from '$lib/server/clients/listClients';

	let {
		client,
		broughtInBy,
		websiteCheck = null,
		pitchStanding = null
	}: { client: ClientSummary; broughtInBy: string; websiteCheck?: WebsiteCheck | null; pitchStanding?: PitchStanding | null } = $props();

	const pitchLabel = $derived(`${websitePitchLabel} · ${pitchFilterLabels[pitchFilterOf(pitchStanding)]}`);

	function describe(client: ClientSummary): string {
		const contact = client.primaryContactName === '' ? 'No contact yet' : client.primaryContactName;
		const projects = `${client.projectCount} project${client.projectCount === 1 ? '' : 's'}`;
		const broughtInLine = broughtInBy === '' ? 'Brought in by nobody named' : `Brought in by ${broughtInBy}`;
		return [contact, projects, leadSourceLabels[client.leadSource], broughtInLine].join(' · ');
	}
</script>

<li class="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
	<div class="min-w-0">
		<a href={companyPagePath(client)} class="font-display hover:text-negative">{client.name}</a>
		<p class="text-xs text-ink-subtle">
			{describe(client)}
			{#if client.awaitingAnswerCount > 0}
				· <span class="text-negative">{client.awaitingAnswerCount} awaiting an answer</span>
			{/if}
		</p>
	</div>
	<div class="flex shrink-0 items-center gap-2">
		{#if isWebsitePitch(client.stage, websiteCheck)}
			<Badge label={pitchLabel} tone="warning" />
		{/if}
		<StagePill stage={client.stage} />
		<ClientRowActions {client} />
	</div>
</li>
