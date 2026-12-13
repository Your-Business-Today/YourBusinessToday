<script lang="ts">
	import { constructionRulesCheckedOn } from '$lib/data/taxCalculator/constructionRules';
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';

	const context = tradeReady();
	const { shell } = $derived(context.wording);
</script>

<footer class="mx-auto w-full max-w-3xl px-4 pb-10 text-sm text-ink-subtle print:hidden">
	<p>{shell.guidanceOnly(shell.region, formatShortDate(constructionRulesCheckedOn))}</p>
</footer>
