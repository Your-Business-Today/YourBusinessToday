<script lang="ts">
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import { dangerButtonClasses, quietButtonClasses } from '$lib/components/site/formStyles';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { neverApproachReasonLabels, type NeverApproachReason } from '$lib/data/neverApproachRules';
	import type { NeverApproachMark } from '$lib/server/network/getNeverApproachMark';

	let { person, mark }: { person: { id: string; name: string }; mark: NeverApproachMark | null } = $props();

	let reasonToForget = $state<NeverApproachReason | null>(null);
	let isForgetModalOpen = $state(false);

	function askToForget(reason: NeverApproachReason) {
		reasonToForget = reason;
		isForgetModalOpen = true;
	}
</script>

<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">What we hold</h2>
	{#if mark !== null}
		<p class="text-sm text-negative">
			Never approach: since {formatBritishDate(mark.since)} they {neverApproachReasonLabels[mark.reason]}.
		</p>
	{/if}
	<div class="flex flex-wrap gap-2">
		<a href={`/people/${person.id}/network-export`} class={quietButtonClasses} download>Download everything we hold</a>
		<button type="button" class={dangerButtonClasses} onclick={() => askToForget('asked_to_be_forgotten')}>Delete: they asked</button>
		<button type="button" class={dangerButtonClasses} onclick={() => askToForget('said_no')}>Delete: they said no</button>
	</div>
</section>

<DangerConfirmModal
	title="Delete what the network holds"
	description={`This deletes every screenshot, position, credential and connection held about “${person.name}”, and their headline, location and about. Their name stays, marked never to be approached. This cannot be undone.`}
	action="?/forgetNetwork"
	fields={{ reason: reasonToForget ?? '' }}
	submitLabel="Delete and never approach"
	bind:isOpen={isForgetModalOpen}
/>
