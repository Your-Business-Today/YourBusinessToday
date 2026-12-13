<script lang="ts">
	import { enhance } from '$app/forms';
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import type { TradeReadySave } from '$lib/data/tradeReady/account/tradeReadyAccount';
	import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import { ukClockAt } from '$lib/data/ukClock';
	import { panelClasses } from './tradeReadyStyles';

	let { save }: { save: TradeReadySave | null } = $props();

	const context = tradeReady();
	const { device } = context;
	const { account: wording } = $derived(context.wording);
	const savedText = $derived(JSON.stringify(device.remembered));
	const savedOn = $derived(save === null ? null : ukClockAt(new Date(save.savedAt)));
</script>

<section class={panelClasses} aria-label={wording.saveHeading}>
	<h2 class="font-display text-xl font-medium">{wording.saveHeading}</h2>
	{#if savedOn === null}
		<p class="text-ink-muted">{wording.notSavedYet}</p>
		<form method="POST" action="?/save" use:enhance>
			<input type="hidden" name="saved" value={savedText} />
			<input type="hidden" name="language" value={context.language} />
			<Button look="primary" size="large" type="submit">{wording.saveNow}</Button>
		</form>
	{:else}
		<p class="font-medium" data-saved-on>{wording.savedOn(`${formatShortDate(savedOn.date)} ${savedOn.time}`)}</p>
		<p class="text-ink-muted">{wording.savesAsYouGo}</p>
	{/if}
</section>
