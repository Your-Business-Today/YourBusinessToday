<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { dangerButtonClasses } from '$lib/components/site/formStyles';
	import { callHoursWords } from '$lib/data/phoneLines/callHours';
	import type { PutThroughPerson } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';

	let { people }: { people: PutThroughPerson[] } = $props();
</script>

{#if people.length === 0}
	<EmptyState message="Nobody is put through on this line: every caller leaves a message. Add someone below." />
{:else}
	<ul class="flex flex-col divide-y divide-line">
		{#each people as person (person.id)}
			<li class="flex flex-wrap items-start justify-between gap-3 py-3">
				<div class="flex min-w-0 flex-col gap-1">
					<p class="font-semibold text-ink">{person.name}, {person.number}</p>
					{#if person.isRungFirst}<p class="text-sm text-ink">Rings first, before Ellie answers</p>{/if}
					{#if person.callHours !== null}<p class="text-sm text-ink">The receptionist may ring them {callHoursWords(person.callHours)}</p>{/if}
					<p class="text-sm text-ink-muted">{person.whenToUse}</p>
					{#if person.accountEmail !== null}<p class="text-sm break-all text-ink-muted">Messages go to {person.accountEmail}</p>{/if}
				</div>
				<form method="POST" action="?/removePutThrough">
					<input type="hidden" name={phoneLineFields.putThroughId} value={person.id} />
					<SubmitButton class={dangerButtonClasses} savingLabel="Taking off…">Take {person.name} off</SubmitButton>
				</form>
			</li>
		{/each}
	</ul>
{/if}
