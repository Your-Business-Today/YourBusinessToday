<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { confirmButtonClasses, panelClasses } from '$lib/components/site/formStyles';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { isWaitingForConfirmation, type WayBackIn } from '$lib/data/secondStep/wayBackIn';

	let { waysBackIn }: { waysBackIn: WayBackIn[] } = $props();

	const waiting = $derived(waysBackIn.filter(isWaitingForConfirmation));
	const confirmed = $derived(waysBackIn.filter((wayBackIn) => !isWaitingForConfirmation(wayBackIn)));
</script>

<section class={panelClasses}>
	<h2 class="font-display text-lg">Ways back in</h2>
	<p class="text-sm text-ink-muted">
		People who lost their second step. Make sure it is them, by a call or in person, before removing their second step.
	</p>
	{#if waiting.length === 0}
		<p class="text-sm text-ink-subtle">Nobody is waiting for a way back in.</p>
	{/if}
	<ul class="flex flex-col divide-y divide-line">
		{#each waiting as wayBackIn (wayBackIn.id)}
			<li class="flex flex-wrap items-center justify-between gap-3 py-3">
				<p class="text-sm">{wayBackIn.accountEmail}, asked {formatUkDateTime(wayBackIn.askedAt)}</p>
				<form method="POST" action="?/confirmWayBackIn">
					<input type="hidden" name="wayBackInId" value={wayBackIn.id} />
					<SubmitButton class={confirmButtonClasses} savingLabel="Removing…">Remove their second step</SubmitButton>
				</form>
			</li>
		{/each}
	</ul>
	{#if confirmed.length > 0}
		<h3 class="font-display text-sm text-ink-subtle">Confirmed</h3>
		<ul class="flex flex-col gap-1 text-sm text-ink-muted">
			{#each confirmed as wayBackIn (wayBackIn.id)}
				<li>
					{wayBackIn.accountEmail}, asked {formatUkDateTime(wayBackIn.askedAt)}; second step removed
					{formatUkDateTime(wayBackIn.confirmedAt ?? '')} by {wayBackIn.confirmedByEmail}
				</li>
			{/each}
		</ul>
	{/if}
</section>
