<script lang="ts">
	import FirstTermsAcceptanceForm from '$lib/components/leadFirstTerms/FirstTermsAcceptanceForm.svelte';
	import FirstTermsWording from '$lib/components/leadFirstTerms/FirstTermsWording.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { companyDetails } from '$lib/data/companyDetails';
	import { formatUkDayAndTime } from '$lib/data/britishDate';
	import { firstTermsAcceptedBy, firstTermsParties } from '$lib/data/leadFirstTerms/firstTermsSections';
	import { firstTermsTitle, firstTermsVersionChanged } from '$lib/data/leadFirstTerms/firstTermsVersion';

	let { data, form } = $props();

	const acceptance = $derived(form?.acceptance ?? data.acceptance);
	const given = $derived(form?.given ?? {});
	const leadName = $derived(data.companyName === '' ? 'your business' : data.companyName);
	const acceptedLine = $derived(
		acceptance === null
			? null
			: firstTermsAcceptedBy({ name: acceptance.acceptedName, role: acceptance.acceptedRole, acceptedOn: formatUkDayAndTime(acceptance.acceptedAt) })
	);
</script>

<svelte:head>
	<title>First terms — {companyDetails.tradingName}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12 sm:px-6 sm:py-20">
	<PageTitle>{firstTermsTitle}</PageTitle>
	<p class="text-sm text-chalk-faint">Version {data.termsVersion}</p>
	<p class="text-chalk/70">{firstTermsParties(leadName)}</p>
	{#if acceptedLine !== null}
		<p class="text-chalk">{acceptedLine}</p>
		<p class="text-chalk/70">Thank you. Nothing more is needed from you on these terms.</p>
	{/if}
	{#if data.isVersionInForce}
		<FirstTermsWording />
	{/if}
	{#if acceptance === null && data.isVersionInForce}
		<FormErrorNote message={form?.message ?? null} />
		<FirstTermsAcceptanceForm {given} />
	{:else if acceptance === null}
		<p class="text-chalk/70">{firstTermsVersionChanged}</p>
	{/if}
</div>
