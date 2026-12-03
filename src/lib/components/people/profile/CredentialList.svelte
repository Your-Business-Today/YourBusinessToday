<script lang="ts">
	import CaptureSourceLink from './CaptureSourceLink.svelte';
	import { credentialKindLabels } from '$lib/data/profileFactRules';
	import { spokenProfileDate } from '$lib/data/profileFactDisplay';
	import type { HeldCredential } from '$lib/server/network/profileFactRecords';

	let { credentials, captureNames }: { credentials: HeldCredential[]; captureNames: Map<string, string> } = $props();
</script>

<ul class="flex flex-col gap-2 text-sm">
	{#each credentials as credential (credential.id)}
		<li class="flex flex-wrap gap-x-3 text-chalk/60">
			<span class="text-chalk">{credential.label}</span>
			<span>{credentialKindLabels[credential.kind]}</span>
			{#if credential.detail !== null}<span>{credential.detail}</span>{/if}
			{#if credential.awardedOn !== null}<span>{spokenProfileDate(credential.awardedOn)}</span>{/if}
			<CaptureSourceLink captureId={credential.captureId} {captureNames} />
		</li>
	{/each}
</ul>
