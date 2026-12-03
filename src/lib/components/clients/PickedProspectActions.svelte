<script lang="ts">
	import AddPickedEmailModal from './AddPickedEmailModal.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import DraftPickedApproachModal from './DraftPickedApproachModal.svelte';
	import { pickedApproachStandingOf, pickedApproachStandings } from '$lib/data/pickedProspects/pickedApproachStanding';
	import { salesJourneySteps } from '$lib/data/salesJourney';
	import { emailStateOf, emailStates } from '$lib/data/pickedProspects/pickedProspect';
	import { researchProgress } from '$lib/data/prospectResearch/prospectFinding';
	import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

	let { prospect, firmName }: { prospect: PickedProspect; firmName: string } = $props();

	const [, approachesStep] = salesJourneySteps;
	const standing = $derived(pickedApproachStandingOf(prospect));
	const hasEmail = $derived(emailStateOf(prospect) === emailStates.found);
	let isDrafting = $state(false);
	let isAddingEmail = $state(false);
</script>

{#if standing === pickedApproachStandings.ready}
	<Button onclick={() => (isDrafting = true)}>Draft approach</Button>
	<DraftPickedApproachModal {prospect} {firmName} bind:isOpen={isDrafting} />
{:else if standing === pickedApproachStandings.researching}
	<a href={`/clients/picked/${prospect.companyNumber}`} class="text-sm text-chalk/70 hover:underline">Researching · {researchProgress(prospect.findingCount)}</a>
	{#if !hasEmail}
		<Button look="ghost" onclick={() => (isAddingEmail = true)}>Add email</Button>
		<AddPickedEmailModal {prospect} {firmName} bind:isOpen={isAddingEmail} />
	{/if}
{:else if standing === pickedApproachStandings.approached}
	<a href={approachesStep.href} class="text-sm text-go hover:underline">Approached</a>
{:else}
	<Button onclick={() => (isAddingEmail = true)}>Add email</Button>
	<AddPickedEmailModal {prospect} {firmName} bind:isOpen={isAddingEmail} />
{/if}
