<script lang="ts">
	import CredentialList from './CredentialList.svelte';
	import PositionList from './PositionList.svelte';
	import ProfileSummary from './ProfileSummary.svelte';
	import { captureNames as nameCaptures } from '$lib/data/profileFactDisplay';
	import { careerKinds, educationKinds, qualificationKinds } from '$lib/data/profileFactSections';
	import type { ProfileFacts } from '$lib/server/network/profileFactRecords';
	import type { ShownCapture } from '$lib/server/captures/captureRecord';

	let { facts, captures }: { facts: ProfileFacts; captures: ShownCapture[] } = $props();

	const captureNames = $derived(nameCaptures(captures));
	const career = $derived(facts.positions.filter((position) => careerKinds.includes(position.kind)));
	const education = $derived(facts.positions.filter((position) => educationKinds.includes(position.kind)));
	const qualifications = $derived(facts.credentials.filter((credential) => qualificationKinds.includes(credential.kind)));
	const skills = $derived(facts.credentials.filter((credential) => !qualificationKinds.includes(credential.kind)));
	const hasProfile = $derived(Object.values(facts.fields).some((field) => field !== null));
</script>

{#if hasProfile}<ProfileSummary {facts} {captureNames} />{/if}

{#if career.length > 0}
	<section class="flex flex-col gap-4">
		<h2 class="font-display text-xl">Career</h2>
		<PositionList positions={career} {captureNames} />
	</section>
{/if}

{#if education.length + qualifications.length > 0}
	<section class="flex flex-col gap-4">
		<h2 class="font-display text-xl">Education and qualifications</h2>
		<PositionList positions={education} {captureNames} />
		<CredentialList credentials={qualifications} {captureNames} />
	</section>
{/if}

{#if skills.length > 0}
	<section class="flex flex-col gap-4">
		<h2 class="font-display text-xl">Skills</h2>
		<CredentialList credentials={skills} {captureNames} />
	</section>
{/if}
