<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { freeHelp } from '$lib/data/tradeReady/whoToCall/freeHelp';
	import { panelClasses, textLinkClasses } from './tradeReadyStyles';

	const context = tradeReady();
	const { whoToCall: wording } = $derived(context.wording);
</script>

<section class={panelClasses} aria-label={wording.freeHelpHeading}>
	<h2 class="font-display text-xl font-medium">{wording.freeHelpHeading}</h2>
	<ul class="flex flex-col">
		{#each freeHelp as place (place.key)}
			{@const { label, purpose } = wording.freeHelp[place.key]}
			<li class="text-ink-muted"><a href={place.url} target="_blank" rel="noopener" class={textLinkClasses}>{label}</a> {purpose}</li>
		{/each}
	</ul>
	<p class="text-ink-muted">{wording.freeHelpAfter}</p>
</section>
