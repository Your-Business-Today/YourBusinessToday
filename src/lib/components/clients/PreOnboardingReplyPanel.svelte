<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PreOnboardingAnswersList from './PreOnboardingAnswersList.svelte';
	import { describeMeetingTime } from '$lib/data/preOnboarding/meetingSlots';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { meetingPlaceLabels } from '$lib/data/preOnboarding/preOnboardingRules';
	import { stageOf, type PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

	let { invitation }: { invitation: PreOnboardingInvitation } = $props();

	const meeting = $derived(meetingLine(invitation));
	const hasAnswers = $derived(Object.keys(invitation.answers).length > 0);

	function meetingLine({ meetingAt, meetingPlace }: PreOnboardingInvitation): string {
		if (meetingAt === null || meetingPlace === null) return '';
		return `Meeting booked for ${describeMeetingTime(meetingAt)}, ${meetingPlaceLabels[meetingPlace].toLowerCase()}.`;
	}
</script>

<DashboardPanel title={`Replied ${formatUkDateTime(invitation.repliedAt)}`} isPadded>
	{#snippet actions()}<Badge label={stageOf(invitation)} />{/snippet}
	<p class="text-ink-muted">From {invitation.toEmail}: {invitation.replySummary}</p>
	{#if meeting !== ''}
		<p class="mt-2 text-ink">{meeting} <a href={`/clients/meetings/${invitation.id}`} class="underline">Open the savings screen</a></p>
	{/if}
	{#if hasAnswers}<PreOnboardingAnswersList answers={invitation.answers} />{/if}
</DashboardPanel>
