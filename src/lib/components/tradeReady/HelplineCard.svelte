<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import PhoneLink from './PhoneLink.svelte';
	import SourceLine from './SourceLine.svelte';
	import { panelClasses } from './tradeReadyStyles';

	let { heading, number, covers, sourceUrl }: { heading: string; number: string; covers: string; sourceUrl: string } = $props();

	const context = tradeReady();
	const { whoToCall: wording } = $derived(context.wording);
	const { verifiedOn } = context.rules;
</script>

<article class={panelClasses} data-helpline={number}>
	<h2 class="font-display text-xl font-medium">{heading}</h2>
	<PhoneLink {number} label={wording.callNumber(number)} isLarge />
	<p class="text-ink-muted">{covers}</p>
	<SourceLine {sourceUrl} checkedOn={verifiedOn} />
</article>
