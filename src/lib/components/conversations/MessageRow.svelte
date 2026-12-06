<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import ProseText from '$lib/components/site/ProseText.svelte';
	import { formatBritishDateTime } from '$lib/data/britishDate';
	import { postedViaChannels } from '$lib/data/conversationTurn';
	import { handOffLabel, type NameOf } from '$lib/data/turnLabels';
	import { askKindLabels } from '$lib/data/askKind';
	import type { NamedMessage } from '$lib/server/conversations/withAuthorNames';

	let {
		message,
		nameOf,
		viewerId
	}: { message: NamedMessage; nameOf: NameOf; viewerId: string } = $props();

	const internalClasses = 'bg-surface';
	const handOff = $derived(
		message.awaiting === null ? null : handOffLabel(message.awaiting, nameOf, viewerId)
	);
</script>

<li class={`flex flex-col gap-1 px-4 py-3 ${message.isInternal ? internalClasses : ''}`}>
	<p class="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-ink-subtle">
		<span class="font-display text-ink-muted">{message.authorName}</span>
		{#if message.postedVia === postedViaChannels.claude}
			<span
				title="Written by their Claude through the connector"
				class="rounded border border-caution px-1.5 font-display text-caution"
			>
				✦ via Claude
			</span>
		{/if}
		<span>· {formatBritishDateTime(message.createdAt)}</span>
		{#if message.isInternal}
			<span>· <span class="text-caution">internal</span></span>
		{/if}
		{#if handOff !== null}
			<span class="font-display text-ink-subtle" title="Who this message waits on"><LineIcon kind="arrowRight" class="h-4 w-4 shrink-0" /> {handOff}</span>
			{#if message.askKind !== null}
				<span
					title="What this ask wants from them"
					class="rounded border border-line px-1.5 font-display text-ink-muted"
				>
					{askKindLabels[message.askKind]}
				</span>
			{/if}
		{/if}
	</p>
	<ProseText text={message.body} class="text-ink" />
</li>
