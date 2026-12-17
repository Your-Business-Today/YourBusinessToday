<script lang="ts">
	import HmrcPressForm from './HmrcPressForm.svelte';
</script>

<HmrcPressForm action="?/readBalances" label="Read what is owed" savingLabel="Reading…" doneNotice="VAT owed and paid read from HMRC">
	<p class="text-sm text-ink-subtle">Reads the VAT charges HMRC holds against the company and the payments it has had, over the last year.</p>
</HmrcPressForm>
