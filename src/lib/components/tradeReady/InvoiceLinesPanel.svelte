<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import InvoiceLineEditor from './InvoiceLineEditor.svelte';
	import { panelClasses, smallPrintClasses } from './tradeReadyStyles';

	const context = tradeReady();
	const { invoice: wording } = $derived(context.wording);
	const { invoice } = context.device;
	const lines = $derived(invoice.lines);
	const canRemove = $derived(lines.length > 1);
</script>

<section class={panelClasses} aria-label={wording.linesHeading}>
	<h2 class="font-display text-xl font-medium">{wording.linesHeading}</h2>
	<p class={smallPrintClasses}>{wording.linesHint}</p>
	{#each lines as line, index (index)}
		<InvoiceLineEditor {line} {index} {canRemove} />
	{/each}
	<div><Button size="large" onclick={() => invoice.addLine()}>{wording.addLine}</Button></div>
</section>
