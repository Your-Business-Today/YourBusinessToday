<script lang="ts">
	import FirstTermsAcceptanceForm from '$lib/components/leadFirstTerms/FirstTermsAcceptanceForm.svelte';
	import FirstTermsWording from '$lib/components/leadFirstTerms/FirstTermsWording.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { companyDetails } from '$lib/data/companyDetails';
	import { formatUkDayAndTime } from '$lib/data/britishDate';
	import { firstTermsAcceptedBy, firstTermsParties, firstTermsSections } from '$lib/data/leadFirstTerms/firstTermsSections';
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
	<p class="text-sm text-ink-faint">Version {data.termsVersion}</p>
	<p class="text-ink-muted">{firstTermsParties(leadName)}</p>
	{#if acceptedLine !== null}
		<p class="text-ink">{acceptedLine}</p>
		<p class="text-ink-muted">Thank you. Nothing more is needed from you on these terms.</p>
	{/if}
	{#if data.isVersionInForce}
		<FirstTermsWording sections={firstTermsSections} />
	{/if}
	{#if acceptance === null && data.isVersionInForce}
		<FormOutcomeNote message={form?.message} />
		<FirstTermsAcceptanceForm {given} />
	{:else if acceptance === null}
		<p class="text-ink-muted">{firstTermsVersionChanged}</p>
	{/if}
</div>
