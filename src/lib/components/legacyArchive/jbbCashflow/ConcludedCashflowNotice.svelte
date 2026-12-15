<script lang="ts">
	import { conclusionSentenceOf, retentionSentenceOf } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowDisplay';

	let { projectFields, isRetentionRelinquished }: { projectFields: Record<string, string>; isRetentionRelinquished: boolean } = $props();
</script>

<p class="rounded-md border border-line-strong bg-surface px-4 py-3 text-sm text-ink">
	<span class="font-semibold">Contract concluded. {conclusionSentenceOf(projectFields)}</span>
	{retentionSentenceOf(isRetentionRelinquished)} Nothing more is claimed, drawn down, ordered or varied: only claims raised and not
	yet paid, unpaid purchase invoices and any retention still to be released are left to move.
</p>
