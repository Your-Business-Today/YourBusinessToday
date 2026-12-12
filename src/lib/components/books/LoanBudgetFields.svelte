<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { LoanBudgetLimits, type LoanBudgetSettings } from '$lib/data/books/loanBudget/loanBudget';

	let { settings }: { settings: LoanBudgetSettings | null } = $props();

	const { longestTitle, longestName, longestText, mostRepaymentMonths } = LoanBudgetLimits;
	const penny = '0.01';
</script>

<FormField label="What the loan is called" hint="Such as Start Up Loan.">
	<input type="text" name="title" required maxlength={longestTitle} value={settings?.title ?? ''} />
</FormField>
<FormField label="Loan amount (£)">
	<input type="number" name="loanAmount" required min={penny} step={penny} value={settings?.loanAmount ?? ''} />
</FormField>
<FormField label="Repaid to" hint="Who the company repays, by name.">
	<input type="text" name="repaidTo" required maxlength={longestName} value={settings?.repaidTo ?? ''} />
</FormField>
<FormField label="Monthly repayment (£)">
	<input type="number" name="monthlyRepayment" required min={penny} step={penny} value={settings?.monthlyRepayment ?? ''} />
</FormField>
<FormField label="First repayment month">
	<input type="month" name="firstRepaymentMonth" required value={settings?.firstRepaymentMonth ?? ''} />
</FormField>
<FormField label="Number of monthly repayments">
	<input type="number" name="repaymentMonths" required min="1" max={mostRepaymentMonths} step="1" value={settings?.repaymentMonths ?? ''} />
</FormField>
<FormField label="Notes" hint="The repayment rules, or anything else the directors agreed.">
	<textarea name="notes" rows="3" maxlength={longestText}>{settings?.notes ?? ''}</textarea>
</FormField>
