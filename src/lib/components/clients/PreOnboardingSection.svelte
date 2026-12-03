<script lang="ts">
	import PreOnboardingReplyPanel from './PreOnboardingReplyPanel.svelte';
	import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

	let { invitations }: { invitations: PreOnboardingInvitation[] } = $props();

	const hasReplied = $derived(invitations.length > 0);
</script>

{#if hasReplied}
	<section class="flex flex-col gap-4">
		<h2 class="font-display text-xl">Pre-onboarding answers</h2>
		{#each invitations as invitation (invitation.id)}
			<PreOnboardingReplyPanel {invitation} />
		{/each}
	</section>
{/if}
