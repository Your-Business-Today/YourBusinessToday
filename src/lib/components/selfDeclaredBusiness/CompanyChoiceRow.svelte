<script lang="ts">
	import { openingFields } from '$lib/data/selfDeclaredBusiness/openingRules';
	import type { CompanyChoice } from '$lib/data/selfDeclaredBusiness/openingRules';

	let { company, isChosen }: { company: CompanyChoice; isChosen: boolean } = $props();
</script>

<label class="flex items-start gap-3 rounded-md border border-line px-4 py-3">
	<input type="radio" name={openingFields.companyNumber} value={company.companyNumber} checked={isChosen} required class="mt-1" />
	<span class="flex flex-col">
		<span class="text-ink">{company.name}</span>
		<span class="text-sm text-ink-muted">{company.companyNumber} · {company.address}</span>
	</span>
</label>
