<script lang="ts">
	import ClientTable from '$lib/components/clients/ClientTable.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import RegisterStageTabs from './RegisterStageTabs.svelte';
	import PitchStepTabs from './PitchStepTabs.svelte';
	import SalesSearchBox from '$lib/components/salesSearch/SalesSearchBox.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { SalesRegister } from '$lib/data/salesRegisters';
	import type { SalesRegisterReading } from '$lib/server/salesRegisters/loadSalesRegister';
	import type { Snippet } from 'svelte';

	let {
		register,
		reading,
		message,
		actions,
		children
	}: {
		register: SalesRegister;
		reading: SalesRegisterReading;
		message: string | null;
		actions?: Snippet;
		children?: Snippet;
	} = $props();

	const { clients } = $derived(reading);
	const { nextStepWhenEmpty } = $derived(register);
</script>

<svelte:head>
	<title>{register.title} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={register.title} {actions}>
	<p class="text-sm text-ink-subtle">{register.description}</p>
</WorkspaceHeader>

{#snippet nextStep()}
	<Button href={nextStepWhenEmpty?.href}>{nextStepWhenEmpty?.label}</Button>
{/snippet}

<div class={workspaceBodyClasses}>
	<SalesSearchBox />
	<nav aria-label="Stages">
		<RegisterStageTabs
			{register}
			chosenStage={reading.stage}
			stageCounts={reading.stageCounts}
			totalCount={reading.totalCount}
			pitchCount={reading.pitchCount}
			isPitchOnly={reading.isPitchOnly}
		/>
	</nav>
	{#if reading.isPitchOnly}
		<nav aria-label="Pitch steps">
			<PitchStepTabs {register} pitchFilter={reading.pitchFilter} pitchCount={reading.pitchCount} pitchFilterCounts={reading.pitchFilterCounts} />
		</nav>
	{/if}
	<FormOutcomeNote {message} />
	{@render children?.()}
	{#if clients.length === 0}
		<EmptyState message={register.whenEmpty} action={nextStepWhenEmpty === null ? undefined : nextStep} />
	{:else}
		<ClientTable {clients} staffMembers={reading.staffMembers} websiteChecks={reading.websiteChecks} pitchStandings={reading.pitchStandings} />
	{/if}
</div>
