<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';

	const context = tradeReady();
	const { shell } = $derived(context.wording);
	const { verifiedOn } = context.rules;
</script>

<footer class="mx-auto w-full max-w-3xl px-4 pb-10 text-sm text-ink-subtle">
	<p>{shell.guidanceOnly(shell.region, formatShortDate(verifiedOn))}</p>
</footer>
