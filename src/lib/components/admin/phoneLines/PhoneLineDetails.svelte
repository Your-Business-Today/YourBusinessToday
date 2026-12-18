<script lang="ts">
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { ringingWords } from '$lib/data/phoneLines/callWords';
	import ClosureList from './ClosureList.svelte';
	import PutThroughList from './PutThroughList.svelte';

	let { line }: { line: PhoneLine } = $props();

	const ringing = $derived(line.ringing);
	const closures = $derived(line.closures);
</script>

<div class="flex flex-col gap-4">
	<dl class="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
		<dt class="text-ink-subtle">Number</dt>
		<dd class="text-ink">{line.number}</dd>
		<dt class="text-ink-subtle">Company</dt>
		<dd class="text-ink">{line.companyName}</dd>
		<dt class="text-ink-subtle">Calls go to</dt>
		<dd class="break-all text-ink">{line.mailbox}</dd>
		{#each line.teamMailboxes as teamMailbox (teamMailbox.team)}
			<dt class="text-ink-subtle">Messages for {teamMailbox.team}</dt>
			<dd class="break-all text-ink">{teamMailbox.mailbox}</dd>
		{/each}
		<dt class="text-ink-subtle">Greeting</dt>
		<dd class="text-ink">{line.greeting}</dd>
		<dt class="text-ink-subtle">Answering</dt>
		<dd class="text-ink">{ringingWords(ringing)}</dd>
		<dt class="text-ink-subtle">Missed-call greeting</dt>
		<dd class="text-ink">{ringing.missedCallGreeting}</dd>
	</dl>
	{#if closures.length > 0}
		<div class="flex flex-col gap-1">
			<h3 class="font-display text-sm font-semibold text-ink-subtle">Closed, Ellie answering every call</h3>
			<ClosureList {closures} />
		</div>
	{/if}
	<div class="flex flex-col gap-1">
		<h3 class="font-display text-sm font-semibold text-ink-subtle">Callers may be put through to</h3>
		<PutThroughList people={line.putThroughPeople} />
	</div>
</div>
