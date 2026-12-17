<script lang="ts">
	import FirstTermsWording from '$lib/components/leadFirstTerms/FirstTermsWording.svelte';
	import CompanySearchForm from '$lib/components/selfDeclaredBusiness/CompanySearchForm.svelte';
	import OpeningForm from '$lib/components/selfDeclaredBusiness/OpeningForm.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { discoveryCallLabel, discoveryCallPath } from '$lib/data/discoveryCall';
	import { firstTermsTitle } from '$lib/data/leadFirstTerms/firstTermsVersion';
	import { selfConnectedFirstTermsSections } from '$lib/data/selfDeclaredBusiness/selfConnectedFirstTerms';
	import { openingIntroduction, noCompanyFound } from '$lib/data/selfDeclaredBusiness/openingWords';

	let { data, form } = $props();

	const given = $derived(form?.given ?? {});
	const companies = $derived(data.companies);
	const hasSearched = $derived(data.companyQuery !== '');
	const hasFoundCompanies = $derived(companies.length > 0);
</script>

<svelte:head>
	<title>Open your business — Your Business Today</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12 sm:px-6 sm:py-20">
	<PageTitle>Open your business</PageTitle>
	<p class="text-ink-muted">{openingIntroduction}</p>
	<CompanySearchForm companyQuery={data.companyQuery} returnPath={data.returnPath} />
	{#if hasSearched && !hasFoundCompanies}
		<p class="text-ink-muted">{noCompanyFound}</p>
	{/if}
	<h2 class="font-display text-xl text-ink">{firstTermsTitle}</h2>
	<p class="text-sm text-ink-faint">Version {data.termsVersion}</p>
	<FirstTermsWording sections={selfConnectedFirstTermsSections} />
	<FormOutcomeNote message={form?.message} />
	{#if hasFoundCompanies}
		<OpeningForm {companies} {given} returnPath={data.returnPath} />
	{/if}
	<p class="text-sm text-ink-muted">
		Rather talk to a person first?
		<a href={discoveryCallPath} class="text-ink underline underline-offset-4">{discoveryCallLabel}</a>
	</p>
</div>
