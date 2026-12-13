<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import { textLinkClasses } from './tradeReadyStyles';

	let { sourceUrl, checkedOn, isStillToVerify = false }: { sourceUrl: string; checkedOn: string; isStillToVerify?: boolean } = $props();

	const context = tradeReady();
	const { shell } = $derived(context.wording);
</script>

<p class="text-xs text-ink-subtle">
	<a href={sourceUrl} target="_blank" rel="noopener" class={textLinkClasses}>{shell.sourceLine(formatShortDate(checkedOn))}</a>
	{#if isStillToVerify}{shell.stillToVerify}{/if}
</p>
