<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
	import { businessProfileWords } from './businessProfileWords';

	let { profile }: { profile: BusinessProfile | null } = $props();

	const shownOrNotGiven = (value: string) => (value === '' ? businessProfileWords.notGiven : value);
</script>

<DashboardPanel title="As others read it" isPadded>
	{#if profile === null}
		<p class="text-sm text-ink-subtle">{businessProfileWords.empty}</p>
	{:else}
		<dl class="grid grid-cols-1 gap-x-8 gap-y-1 text-sm sm:grid-cols-[10rem_1fr] sm:gap-y-3">
			<dt class="font-medium text-ink-subtle">Trading name</dt>
			<dd class="pb-2 text-ink sm:pb-0">{profile.tradingName}</dd>
			<dt class="font-medium text-ink-subtle">Skills</dt>
			<dd class="pb-2 text-ink sm:pb-0">{profile.skills.join(', ')}</dd>
			<dt class="font-medium text-ink-subtle">Works from</dt>
			<dd class="pb-2 text-ink sm:pb-0">{profile.areaServed}, up to {profile.travelsMiles} miles</dd>
			<dt class="font-medium text-ink-subtle">About</dt>
			<dd class="pb-2 break-words whitespace-pre-line text-ink sm:pb-0">{shownOrNotGiven(profile.description)}</dd>
			<dt class="font-medium text-ink-subtle">Email</dt>
			<dd class="pb-2 break-words text-ink sm:pb-0">{shownOrNotGiven(profile.contactEmail)}</dd>
			<dt class="font-medium text-ink-subtle">Phone</dt>
			<dd class="pb-2 text-ink sm:pb-0">{shownOrNotGiven(profile.contactPhone)}</dd>
			<dt class="font-medium text-ink-subtle">Website</dt>
			<dd class="pb-2 break-words text-ink sm:pb-0">{shownOrNotGiven(profile.website)}</dd>
		</dl>
	{/if}
</DashboardPanel>
