<script lang="ts">
	import { isLapsedOnSite, onSiteNoteOf, type ComplianceCompany } from '$lib/legacyArchives/jbb/compliance/complianceRow';

	let { company }: { company: ComplianceCompany } = $props();

	const note = $derived(onSiteNoteOf(company));
</script>

<span class="flex flex-col">
	<span>{company.name}</span>
	{#if note !== ''}
		<span class={['text-xs', isLapsedOnSite(company) ? 'text-caution' : 'text-ink-subtle']}>{note}</span>
	{/if}
</span>
