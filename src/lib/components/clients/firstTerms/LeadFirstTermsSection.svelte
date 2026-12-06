<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import MakeFirstTermsLinkButton from './MakeFirstTermsLinkButton.svelte';
	import { describeFirstTermsStanding, firstTermsStandingKinds, firstTermsStandingOf, isFirstTermsShown } from '$lib/data/leadFirstTerms/firstTermsStanding';
	import type { ClientStage } from '$lib/data/clientLifecycle';
	import type { FirstTermsLink } from '$lib/data/leadFirstTerms/firstTermsLink';

	let { stage, links }: { stage: ClientStage; links: FirstTermsLink[] | null } = $props();

	const standing = $derived(firstTermsStandingOf(links));
	const isShown = $derived(isFirstTermsShown(stage, links));
	const canMakeLink = $derived(standing.kind === firstTermsStandingKinds.noLink);
	const address = $derived(standing.kind === firstTermsStandingKinds.waiting ? standing.address : null);
</script>

{#if isShown}
	<section class="flex flex-col gap-4">
		<h2 class="font-display text-xl">First terms</h2>
		<DashboardPanel isPadded>
			<div class="flex flex-col gap-3">
				<p class="text-chalk/70">{describeFirstTermsStanding(standing)}</p>
				{#if address !== null}
					<FormField label="The lead's link" hint="Copy it and send it to the lead yourself. The lead accepts on it. Nobody can accept for them.">
						<input value={address} readonly />
					</FormField>
				{/if}
				{#if canMakeLink}
					<MakeFirstTermsLinkButton action="?/makeFirstTermsLink" />
				{/if}
			</div>
		</DashboardPanel>
	</section>
{/if}
