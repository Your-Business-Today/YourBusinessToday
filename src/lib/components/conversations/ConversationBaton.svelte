<script lang="ts">
	import BatonTrack from './BatonTrack.svelte';
	import { batonStations } from './batonStations';
	import { elapsedPhrase } from '$lib/data/elapsedTime';
	import { personLabel, readTurn, type NameOf } from '$lib/data/turnLabels';
	import { postedViaChannels, turnStages, type ConversationTurn } from '$lib/data/conversationTurn';
	import { nextMoveSentence } from '$lib/data/nextMoveSentence';
	import type { NextAction } from '$lib/data/nextAction';

	let {
		turn,
		nameOf,
		viewerId,
		nextAction = null
	}: { turn: ConversationTurn | null; nameOf: NameOf; viewerId: string; nextAction?: NextAction | null } = $props();

	const reading = $derived(turn === null ? null : readTurn(turn, nameOf, viewerId));
	const stations = $derived(turn === null ? [] : batonStations(turn, nameOf, viewerId));
	const lastWord = $derived.by(() => {
		if (turn === null) return '';
		const speaker = personLabel(turn.authorAccountId, nameOf, viewerId);
		const via = turn.postedVia === postedViaChannels.claude ? ' via Claude' : '';
		return `last word ${elapsedPhrase(turn.since)} · ${speaker}${via}`;
	});
	const nextMove = $derived(nextAction === null ? null : nextMoveSentence(nextAction, nameOf, viewerId));
	const isInFlight = $derived(reading?.stage === turnStages.sent);
	const accent = $derived.by(() => {
		if (reading === null || reading.stage === turnStages.quiet) return 'hairline';
		if (reading.isOnViewer) return 'signal';
		if (reading.isOnClaude) return 'caution';
		return 'go';
	});
	const borderClasses: Record<string, string> = {
		hairline: 'border-line',
		signal: 'border-negative bg-negative-ground',
		caution: 'border-caution bg-caution-ground',
		go: 'border-positive bg-positive-ground'
	};
</script>

<section class={`flex flex-col gap-3 rounded-md border p-4 ${borderClasses[accent]}`}>
	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<span class="font-display text-xs text-ink-subtle">Whose turn</span>
		{#if turn !== null}
			<span class="font-display text-xs text-ink-subtle">{lastWord}</span>
		{/if}
	</div>
	{#if reading === null}
		<p class="text-sm text-ink-subtle">
			Nothing said yet. When you post, say who should answer — a person, or their Claude.
		</p>
	{:else}
		<p class="font-display text-lg" class:text-negative={reading.isOnViewer}>{reading.headline}</p>
		{#if stations.length > 0}
			<BatonTrack {stations} {accent} {isInFlight} />
		{/if}
		{#if reading.isOnViewer && isInFlight}
			<p class="text-xs text-ink-subtle">
				Ask your Claude to read the latest messages and it will pick this up — or answer below.
			</p>
		{/if}
	{/if}
	{#if nextMove !== null}
		<p class="text-sm text-ink-muted">{nextMove}</p>
	{/if}
</section>
