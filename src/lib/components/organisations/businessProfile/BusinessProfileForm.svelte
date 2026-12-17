<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { businessProfileLimits as limits } from '$lib/data/businessProfiles/businessProfileLimits';
	import { skillsAsWords } from '$lib/data/businessProfiles/businessProfileSkills';
	import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
	import { businessProfileWords } from './businessProfileWords';

	let { profile }: { profile: BusinessProfile | null } = $props();

	const tracker = new FormTracker();
	const skillsLongest = limits.mostSkills * (limits.longestSkill + 2);
</script>

<DashboardPanel title="Edit the profile" isPadded>
	<form method="POST" action="?/saveProfile" use:enhance={tracker.submit()} class="flex flex-col gap-4">
		<FormField label="Trading name">
			<input name="tradingName" required maxlength={limits.longestTradingName} value={profile?.tradingName ?? ''} />
		</FormField>
		<FormField label="Skills" hint={`The trades you offer, split by commas, at most ${limits.mostSkills}. Such as builder, roofer, loft conversions.`}>
			<textarea name="skills" rows="3" required maxlength={skillsLongest}>{skillsAsWords(profile?.skills ?? [])}</textarea>
		</FormField>
		<FormField label="Works from" hint="A UK town or postcode.">
			<input name="areaServed" required maxlength={limits.longestAreaServed} value={profile?.areaServed ?? ''} />
		</FormField>
		<FormField label="Travels up to (miles)">
			<input name="travelsMiles" type="number" required min={limits.fewestMilesTravelled} max={limits.mostMilesTravelled} step="1" value={profile?.travelsMiles ?? ''} />
		</FormField>
		<FormField label="About the business">
			<textarea name="description" rows="4" maxlength={limits.longestDescription}>{profile?.description ?? ''}</textarea>
		</FormField>
		<FormField label="Contact email">
			<input name="contactEmail" type="email" maxlength={limits.longestContactEmail} value={profile?.contactEmail ?? ''} />
		</FormField>
		<FormField label="Contact phone">
			<input name="contactPhone" type="tel" maxlength={limits.longestContactPhone} value={profile?.contactPhone ?? ''} />
		</FormField>
		<FormField label="Website" hint="Starting https://">
			<input name="website" type="url" maxlength={limits.longestWebsite} value={profile?.website ?? ''} />
		</FormField>
		<div class="flex flex-col items-start gap-1">
			<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{businessProfileWords.save}</Button>
			<FormErrorNote message={tracker.errorMessage} />
		</div>
	</form>
</DashboardPanel>
