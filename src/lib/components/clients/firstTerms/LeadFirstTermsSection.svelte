<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FirstTermsLinkField from './FirstTermsLinkField.svelte';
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
				<p class="text-ink-muted">{describeFirstTermsStanding(standing)}</p>
				{#if address !== null}
					<FirstTermsLinkField {address} />
				{/if}
				{#if canMakeLink}
					<MakeFirstTermsLinkButton action="?/makeFirstTermsLink" />
				{/if}
			</div>
		</DashboardPanel>
	</section>
{/if}
