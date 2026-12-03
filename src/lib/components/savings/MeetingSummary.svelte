<script lang="ts">
	import { describeMeetingTime } from '$lib/data/preOnboarding/meetingSlots';
	import type { MeetingPlace } from '$lib/data/preOnboarding/preOnboardingRules';
	import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

	let { invitation }: { invitation: PreOnboardingInvitation } = $props();

	const placesAsStaffSayThem: Record<MeetingPlace, string> = { video_call: 'by video call', their_premises: 'at their premises' };

	const meeting = $derived(meetingLine(invitation));
	const answers = $derived(invitation.answers);
	const fixFirst = $derived(answers.fixFirst);

	function meetingLine({ meetingAt, meetingPlace }: PreOnboardingInvitation): string {
		if (meetingAt === null || meetingPlace === null) return 'No meeting booked yet.';
		return `Meeting ${describeMeetingTime(meetingAt)}, ${placesAsStaffSayThem[meetingPlace]}.`;
	}
</script>

<p class="text-chalk">{meeting}</p>
<p class="text-chalk/70">When they replied: {invitation.replySummary}</p>
{#if fixFirst !== undefined}<p class="text-chalk/70">What they would fix first: {fixFirst}</p>{/if}
