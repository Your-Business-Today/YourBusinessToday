<script lang="ts">
	import type { ArchivedPolicy } from '$lib/legacyArchives/jbb/policies/archivedPolicy';

	let { policy }: { policy: ArchivedPolicy } = $props();

	const { signOffs } = $derived(policy);
</script>

<p class="mb-2 text-sm whitespace-pre-line text-ink-subtle">Declaration: {policy.declaration}</p>
{#if signOffs.length === 0}
	<p class="py-0.5 text-sm text-ink-subtle">Nobody has been asked to sign this revision yet.</p>
{/if}
<ul class="flex flex-col gap-1">
	{#each signOffs as signOff (signOff.signOffId)}
		<li class="text-sm">
			<span class="text-ink">{signOff.who}</span>
			{#if signOff.details !== ''}<span class="text-ink-subtle"> · {signOff.details}</span>{/if}
			—
			<span class={signOff.isSigned ? 'text-positive' : 'text-ink-subtle'}>{signOff.signedLine}</span>
			<span class="text-ink-subtle"> · {signOff.wayOfSigning}</span>
		</li>
	{/each}
</ul>
