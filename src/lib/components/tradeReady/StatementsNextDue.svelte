<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { nextStatementDue, type TaxMonth } from '$lib/data/tradeReady/statements/taxMonths';
	import { formatShortDate, todayAsIsoDate } from '$lib/data/tradeReady/tradeReadyFormatting';

	let { months }: { months: TaxMonth[] } = $props();

	const context = tradeReady();
	const { statements: wording } = $derived(context.wording);
	const next = $derived(nextStatementDue(months, todayAsIsoDate()));
</script>

{#if next !== null}
	<p class="rounded-md border border-line bg-raised p-3 text-sm text-ink-muted">{wording.nextDue(formatShortDate(next.dueOn), next.endsOn)}</p>
{/if}
