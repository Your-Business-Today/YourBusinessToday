<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordLeadNoForm from './RecordLeadNoForm.svelte';
	import DeleteLeadDataButton from './DeleteLeadDataButton.svelte';
	import DeletionCertificate from './DeletionCertificate.svelte';
	import { describeLeadNoStanding } from '$lib/data/leadNo/leadNoWords';
	import { leadNoStandingKinds } from '$lib/data/leadNo/leadNoStanding';
	import { isOnLeadsRegister } from '$lib/data/salesRegisters';
	import type { ClientStage } from '$lib/data/clientLifecycle';
	import type { LeadNoReading } from '$lib/server/leadNo/readLeadNo';

	let { stage, reading, today }: { stage: ClientStage; reading: LeadNoReading; today: string } = $props();

	const standing = $derived(reading.standing);
	const isChoosing = $derived(standing.kind === leadNoStandingKinds.choosing);
	const shownCertificate = $derived(standing.kind === leadNoStandingKinds.deleted ? standing.deletion.certificate : reading.certificate);
	const isShown = $derived(isOnLeadsRegister(stage) || standing.kind === leadNoStandingKinds.deleted);
	const canDelete = $derived(standing.kind === leadNoStandingKinds.due && reading.certificate !== null);
</script>

{#if isShown}
	<section class="flex flex-col gap-4">
		<h2 class="font-display text-xl">If they do not go ahead</h2>
		<DashboardPanel isPadded>
			<div class="flex flex-col gap-4">
				<p class="text-ink-muted">{describeLeadNoStanding(standing)}</p>
				{#if shownCertificate !== null}
					<DeletionCertificate certificate={shownCertificate} />
				{/if}
				{#if canDelete}
					<DeleteLeadDataButton clientName={reading.clientName} />
				{/if}
				{#if isChoosing}
					<RecordLeadNoForm {today} />
				{/if}
			</div>
		</DashboardPanel>
	</section>
{/if}
