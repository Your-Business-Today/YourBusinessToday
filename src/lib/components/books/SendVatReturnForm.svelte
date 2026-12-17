<script lang="ts">
	import HmrcPressForm from './HmrcPressForm.svelte';
	import { PeriodFieldNames } from '$lib/data/books/page/booksPeriodQuery';
	import { declarationFieldName, vatDeclarationWording } from '$lib/data/books/hmrc/vatSubmission';
	import type { VatPeriod } from '$lib/data/books/vatReturn/vatPeriod';

	let { period }: { period: VatPeriod } = $props();
</script>

<HmrcPressForm action="?/sendReturn" label="Send to HMRC" savingLabel="Sending…" doneNotice="VAT return sent to HMRC">
	<p class="text-sm text-ink-subtle">
		Sends these nine boxes to HMRC for the period it expects, then marks the return filed: nothing dated in the period can be posted, changed or
		deleted again, and HMRC is never sent the period twice.
	</p>
	<input type="hidden" name={PeriodFieldNames.start} value={period.start} />
	<input type="hidden" name={PeriodFieldNames.end} value={period.end} />
	<label class="flex items-start gap-2 text-sm">
		<input type="checkbox" name={declarationFieldName} required class="mt-1" />
		<span>{vatDeclarationWording}</span>
	</label>
</HmrcPressForm>
