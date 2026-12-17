<script lang="ts">
	import { areasToFixFirst } from '$lib/data/preOnboarding/areasToFixFirst';
	import { describeMeetingTime } from '$lib/data/preOnboarding/meetingSlots';
	import type { MeetingPlace } from '$lib/data/preOnboarding/preOnboardingRules';
	import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

	let { invitation }: { invitation: PreOnboardingInvitation } = $props();

	const placesAsStaffSayThem: Record<MeetingPlace, string> = { video_call: 'by video call', their_premises: 'at their premises' };

	const meeting = $derived(meetingLine(invitation));
	const answers = $derived(invitation.answers);
	const reasonForContact = $derived(answers.reasonForContact);
	const fixFirst = $derived(areasToFixFirst(answers).join(' and '));

	function meetingLine({ meetingAt, meetingPlace }: PreOnboardingInvitation): string {
		if (meetingAt === null || meetingPlace === null) return 'No meeting booked yet.';
		return `Meeting ${describeMeetingTime(meetingAt)}, ${placesAsStaffSayThem[meetingPlace]}.`;
	}
</script>

<p class="text-ink">{meeting}</p>
<p class="text-ink-muted">When they replied: {invitation.replySummary}</p>
{#if reasonForContact !== undefined}<p class="text-ink-muted">What made them get in touch: {reasonForContact}</p>{/if}
{#if fixFirst !== ''}<p class="text-ink-muted">The area keeping them up at night: {fixFirst}</p>{/if}
