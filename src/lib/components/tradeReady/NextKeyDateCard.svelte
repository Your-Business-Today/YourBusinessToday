<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import type { KeyDateAhead } from '$lib/data/tradeReady/keyDates/keyDates';
	import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';

	let { keyDate }: { keyDate: KeyDateAhead } = $props();

	const context = tradeReady();
	const { keyDates: wording } = $derived(context.wording);
	const { title } = $derived(wording.kinds[keyDate.kind]);
</script>

<section class="flex flex-col gap-1 rounded-md bg-band p-5 text-band-ink" aria-label={wording.nextLabel}>
	<span class="text-sm text-band-muted">{wording.nextLabel}</span>
	<b class="font-display text-3xl font-medium" data-next-date>{formatShortDate(keyDate.dueOn)}</b>
	<span>{wording.nextIn(title, keyDate.daysAway)}</span>
</section>
